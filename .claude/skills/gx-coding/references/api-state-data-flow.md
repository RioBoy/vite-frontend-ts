# API, State, dan Alur Data

```
Page / Component
   ├── useDataListHook / useDataDetailHook / hook fitur ──► service/api/<service>/*.api.ts ──► _config.api.ts (_shapeMethod*) ──► helper/base/api.helper.ts (axios)
   ├── use<Nama>Store (data referensi, di-cache) ─────────► service/api/<service>/*.api.ts
   ├── useGlobalPrivateContext (profil, role, permission, tema)
   └── context fitur ─► hook fitur ─► service/api
```

Base URL setiap service berasal dari `config/env.config.ts` (lihat [docs/README.md](../../../../docs/README.md) bagian Environment).

## 1. Service API

### Endpoint

-   Service utama project (ruang lingkup service ini): endpoint di `service/api/_endPoint.api.ts`, fungsi API di `service/api/<domain>.api.ts`, langsung di root `service/api/` tanpa subfolder. Base URL memakai `BASE_API` atau konstanta khusus service ini (mis. `BASE_API_<SERVICE>`).
-   Service lain: subfolder `service/api/<service>/` berisi `_<service>.endPoint.ts` dan `<domain>.api.ts`.

```ts
// service/api/sales/_sales.endPoint.ts
import { objectPathEndPointAPI } from '@/config/base/objectPath.config'
import { BASE_API_SALES_MANAGEMENT } from '@/config/env.config'
const baseAPISales: string = String(BASE_API_SALES_MANAGEMENT)

export const SrvLead = objectPathEndPointAPI(baseAPISales + '/leads')
export const SrvLeadStatus = baseAPISales + '/components/leads/statuses'
```

`objectPathEndPointAPI(url, features?)` menghasilkan `main`, `detail(id)`, `update(id, isSlashUpdate?)`, `delete(id)`, plus endpoint tambahan dari `features`:

```ts
const SrvLeadFeature = [{ name: 'history', path: '/histories', isMenuId: true }]
// Punya features → beri tipe SrvWithFeature (import dari '../type/config.type')
export const SrvLead: SrvWithFeature = objectPathEndPointAPI(
    baseAPISales + '/leads',
    SrvLeadFeature,
)

SrvLead.history('uuid') // => <base>/leads/uuid/histories
```

-   Tipe `SrvWithFeature` (`service/api/type/config.type.ts`) **hanya** diberikan jika `objectPathEndPointAPI` menerima `features`, supaya endpoint dari `features` bisa dipanggil. Tanpa `features`, jangan beri anotasi tipe (biarkan hasil inferensi, mis. `export const SrvReport = objectPathEndPointAPI(baseAPIReport)` di customer). Jangan pakai `UrlCRUDType` untuk hasil `objectPathEndPointAPI`, karena semua key-nya opsional.
-   Path turunan dari resource yang sama (sub-resource atau aksi, mis. `/leads/:id/histories`, `/configurations/:id/enables`) ditulis lewat `features`, bukan string baru yang menyambung `detail(id)` secara manual. Feature dengan `path: ''` dan `isMenuId: true` menghasilkan `<main>/<id>` (dipakai untuk method selain bawaan CRUD, lihat "Fungsi API").

Endpoint sederhana boleh berupa string atau fungsi (`SrvStorageLink(path)`).

### Fungsi API

Ditulis di `service/api/<domain>.api.ts` (service utama project) atau `service/api/<service>/<domain>.api.ts` (service lain).

**CRUD standar** dengan `_shapeObjectMethodCRUD`:

```ts
import { _shapeMethodGet, _shapeObjectMethodCRUD } from '../_config.api'
import { SrvLead, SrvLeadStatus } from './_sales.endPoint'

export const apiLead = { ..._shapeObjectMethodCRUD(SrvLead) }

apiLead.list(search)                       // GET main + query (cancel token otomatis)
apiLead.detail(id)                         // GET detail
apiLead.add(payload)                       // POST main
apiLead.addWithData(payload, isMsgError?)  // POST multipart/form-data
apiLead.update(id, payload, isMsgError?)   // PUT
apiLead.patch(id, payload)                 // PATCH
apiLead.updateWithData(id, payload, isSlashUpdate?, isMsgError?) // POST multipart ke update
apiLead.delete(id, optionalTCFeature?)     // DELETE
```

**`api<Nama>` = resource utama sebuah page**, bukan hanya objek CRUD. Data utama yang ditampilkan page (list di page itu) selalu diberi nama `api<Nama>`, karena page tersebut kemungkinan punya CRUD. Selama page baru punya list, `api<Nama>` boleh berupa fungsi list; saat page mendapat aksi CRUD, ubah menjadi objek `_shapeObjectMethodCRUD` dan ganti semua pemakainya sekaligus. Contoh dari `gxone-fe-customer-management` (page Virtual Account, saat ini hanya list):

```ts
export const apiVirtualAccount = <T extends object>(search: T = {} as T) =>
    _shapeMethodGetSearch(
        SrvVirtualAccount,
        search,
        'tcGetSearchVirtualAccount',
    )

useDataListHook({ urlAPI: apiVirtualAccount })
```

**Jangan meng-override method `_shapeObjectMethodCRUD`.** Objek `api<Nama>` hanya berisi `..._shapeObjectMethodCRUD(Srv<Nama>)`. Jika backend memakai method atau path berbeda dari bawaan (mis. update lewat `POST`, hapus di path lain, aksi `enable`), tulis fungsi tunggal terpisah dengan nama `<aksi><Nama>`, memakai path dari `Srv<Nama>` (bawaan atau `features`). Pola ini dipakai `blocking.api.ts` di `gxone-fe-customer-management`:

```ts
// _endPoint.api.ts
const SrvBlockingFeature = [
    { name: 'block', path: '', isMenuId: true },
    { name: 'blockEnable', path: '/enables', isMenuId: true },
]

export const SrvBlockingConfiguration: SrvWithFeature = objectPathEndPointAPI(
    baseAPIBlockingComponent + '/configurations',
    SrvBlockingFeature,
)

// blocking.api.ts
export const apiBlockConfiguration = {
    ..._shapeObjectMethodCRUD(SrvBlockingConfiguration),
}

export const updateBlockConfiguration = <T extends object>(
    blockId: number,
    formRequest: T = {} as T,
) => _shapeMethodPut(SrvBlockingConfiguration.block(blockId), formRequest)

export const enableBlockConfiguration = (blockId: number) =>
    _shapeMethodPatch(SrvBlockingConfiguration.blockEnable(blockId))
```

Pemakai memanggil `apiBlockConfiguration.list(...)` untuk CRUD bawaan dan `updateBlockConfiguration(...)` untuk aksi khusus.

**Jangan membuat fungsi GET baru untuk resource yang sudah punya `api<Nama>`.** Variasi pengambilan data (tanpa `page`, filter tertentu) diatur di tempat pemakainya lewat objek search, bukan dengan fungsi API baru:

```ts
// Semua data milik satu induk, tanpa pagination: cukup tidak mengirim `page`
apiLeadItem.list({ leadId }, 'Detail')

// Dari useDataListHook: buang param yang tidak dipakai lewat destructuring
useDataListHook({
    urlAPI: ({ page, ...rest }) => apiLeadItem.list(rest),
})
```

-   Argumen kedua `list` (`optionalTCFeature`) dipakai jika endpoint yang sama dipanggil bersamaan dari beberapa tempat (mis. list tab dan data context), supaya token cancel berbeda dan request tidak saling membatalkan.
-   Fungsi tunggal `get<Nama>` / `list<Nama>` hanya untuk endpoint pendukung yang bukan resource utama page (data pilihan, statics, list di dalam komponen seperti `listBlockingActivity` di item batch blocking).

**Endpoint khusus** lain (data pilihan, statics) memakai `_shapeMethod*` langsung:

```ts
export const listLeadStatus = () =>
    _shapeMethodGet(SrvLeadStatus, 'tcGetListLeadStatus')

export const getCompanyOffice = <T extends object>(
    search: T = {} as T,
    tc: string = 'tcGetCompanyOffice',
) => _shapeMethodGetSearch(SrvCompanyOffice, search, tc)
```

### Perilaku `_shapeMethod*` (`service/api/_config.api.ts`)

| Fungsi                                 | Parameter                                                                                      |
| -------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `_shapeMethodGet`                      | `(url, tokenCancel = '', isMsgCatch = true)`                                                   |
| `_shapeMethodGetSearch`                | `(url, search, tokenCancel = '')`; `search` diubah jadi query string                           |
| `_shapeMethodPost` / `_shapeMethodPut` | `(url, payload, isMsgSuccess = true, tokenCancel = '', isFormData = false, isMsgError = true)` |
| `_shapeMethodPatch`                    | `(url, payload, isMsgSuccess = true, tokenCancel = '', isFormData = false)`                    |
| `_shapeMethodDel`                      | `(url, tokenCancel = '', isMsgSuccess = true, payload = {})`                                   |
| `_shapeMethodGetDownload`              | `(url, search, fileName)`; download blob                                                       |

-   Header (`Authorization: Bearer <ls_token>`, `Token`, dll) dipasang otomatis oleh `_configHeadBody()`.
-   Status 401 di semua method → `manageHandleTokenExpired()` (modal token expired).
-   **GET**: mengembalikan `res.data` jika sukses, `null` jika tidak, dan `undefined` jika request gagal/dibatalkan. Tidak pernah menampilkan toast.
-   **POST/PUT/PATCH**: semua status HTTP masuk ke `then`. Sukses → toast sukses (`isMsgSuccess`); gagal → toast error dari `status` response (`isMsgError`, PATCH selalu). Hasil tetap dikembalikan, jadi cek dengan `isSuccess`.
-   **DELETE**: sukses → toast sukses. Error HTTP hanya menampilkan toast jika `tokenCancel` diisi; lewat `apiX.delete(id)`, isi `optionalTCFeature` supaya error tampil.
-   `tokenCancel` hanya membatalkan request lama pada **GET** (`_shapeMethodGet`/`GetSearch`). Di POST/PUT/PATCH/DEL parameter ini hanya memengaruhi notifikasi error di `catch`.
-   Nama `tokenCancel`: `'tc<Aksi><Nama>'` (mis. `'tcGetListLeadStatus'`, `'tcGetCompanyOffice'`), unik per fungsi API supaya request fungsi lain tidak ikut terbatalkan. Jadikan parameter default `tc` (lihat `getCompanyOffice` di atas) agar pemanggil bisa memberi token lain jika fungsi yang sama dipanggil bersamaan dari beberapa tempat.
-   **Jangan mengisi token khusus** saat memanggil fungsi API (termasuk di `configStoreWithAPI`) kecuali fungsi yang sama memang dipanggil bersamaan di halaman yang sama, sehingga token default akan saling membatalkan. Contoh yang perlu: data context detail dan list tab yang memanggil `apiX.list` bersamaan (`apiX.list(search, 'Detail')`). Jika tidak, pakai default: `configStoreWithAPI(getX)`, atau `configStoreWithAPI(() => listX())` jika argumen pertama fungsi itu adalah token, bukan search.
-   Argumen kedua `apiX.delete(id, optionalTCFeature)` berbeda fungsinya: jika diisi (nilai apa pun), error DELETE ditampilkan sebagai toast. Secara default **tidak diisi**; isi hanya untuk kasus khusus yang disepakati, mis. backend menolak hapus karena aturan bisnis dan pesannya wajib terlihat pengguna.
-   Hasil bertipe `Promise<APIResponse>` (`{ status, result, pagination? }`). Cek dengan `isSuccess(resData)`, ambil data dari `resData.result`.

```ts
apiLead.detail(id).then((resData) => {
    if (isSuccess(resData)) {
        setDetail(resData.result)
    }
})
```

### Service storage (`service/api/storage/`)

-   `getStorageLink(path, headers)`: ambil file sebagai blob (`_shapeMethodGetStorage`, header auth ikut dikirim).
-   `generateStorageToken(id, formRequest)`: buat token akses folder.
-   Dipakai lewat `hook/useGetFileStorage.hook.ts` dan `common/misc/PreviewFile.tsx`.
-   Env: `BASE_API_STORAGE`, `BASE_API_WEB_STORAGE`, `BASE_API_STORAGE_LINK`.

### Menambah API baru

1. Env `VITE_BASE_API_<NAMA>` di semua `.env*` dan konstanta `BASE_API_<NAMA>` di `env.config.ts` (jika service baru).
2. Endpoint di `service/api/_endPoint.api.ts` (service utama project) atau `service/api/<service>/_<service>.endPoint.ts` (service lain).
3. Fungsi di `<domain>.api.ts` (root `service/api/` untuk service utama, subfolder `<service>/` untuk service lain): `api<Nama>` untuk resource utama page (`{ ..._shapeObjectMethodCRUD(Srv<Nama>) }`, atau fungsi list selama page baru punya list), fungsi tunggal `<aksi><Nama>` untuk endpoint pendukung dan aksi khusus.
4. Tipe response/payload di `type/` fitur atau `src/type/`.

## 2. Hook Data Generik (`hook/base/`)

### `useDataListHook` — list + search + pagination

```ts
const { __list, __isLoading, __search, __pagination, __actionPagination, __actionChange, ... } =
    useDataListHook({
        urlAPI: apiLead.list,            // (search) => Promise
        advancedSearch: { limit: 100 },  // filter default, digabung ke { search: '', page: 1 }
        parameterByList: '',             // isi jika list ada di resData.result[<key>]
        isAutoSearch: true,              // fetch saat mount (juga memulihkan state dari location)
        isClearAutoSearch: true,         // fetch ulang setelah clear
        isHideSidebar: false,
        isLoadMore: false,               // true = halaman berikutnya di-append
        paramRestoreState: RESTORE_STATE, // key location.state yang dipulihkan saat mount; list di halaman detail pakai key sendiri (composition.md 3d)
    })
```

Return:

-   Data: `__list`, `__isLoading`, `__search`, `__setSearch`, `__pagination`, `__setPagination`
-   Search: `__actionChange(name, value)`, `__actionChangeManual(event)`, `__actionClear()`, `__actionSubmit(event)`, `__actionGetData(search)`, `__actionPagination(page, search?)`
-   Ubah list lokal tanpa fetch ulang:
    -   `__actionSetList(list)` (append jika `isLoadMore`)
    -   `__actionAdd(newData, key = 'id', isFirst = false, parentParameter = '')`: tambah atau ganti jika `key` sama; `newData` boleh satu item atau array
    -   `__actionUpdate(newData, key = 'id', isUseOld = false, parentParameter = '')`: ganti item (gabung dengan item lama jika `isUseOld`)
    -   `__actionUpdateAll(list)`, `__actionRemove(value, key = 'id', parentParameter = '')`, `__actionRemoveAll()`
-   Counter advance search: `__countAdvance`, `__isUseSearch`, `__actionCountAdvance`, `__actionSetIsUseSearch`, `__actionClearCount`

#### Setelah tambah, ubah, atau hapus

List **tidak** di-fetch ulang. Pakai hasil API (`resData.result` yang diteruskan ke `callBack` milik `ModalWithActionFormCRUDLogic` / `ConfirmRemoveListLogic`) untuk mengubah list lokal. Pola ini dipakai customer, billing, dan business (mis. billing `SettingGeneralTabReason.tsx`):

```tsx
callBack: (result) => (__isEdit ? __actionUpdate(result) : __actionAdd(result)),

// hapus
callBack: () => __actionRemove(selectedRemove.id),
```

-   `__actionAdd` memakai default `isFirst = false` (data baru di akhir list). **Jangan** mengisi `isFirst = true` tanpa persetujuan user; jika data baru dirasa perlu tampil paling atas, tanyakan dulu ke user beserta alasannya.
-   Konsekuensi yang diterima: data baru tetap tampil walaupun tidak cocok dengan filter aktif, dan total pagination tidak berubah sampai list dimuat lagi.
-   Fetch ulang hanya untuk data yang **dihitung backend** dan tidak ikut dikembalikan response aksi (mis. versi berlaku `currentVersionId` di `gxone-fe-workspace-management` setelah versi berubah). Fetch ulang data itu saja, bukan list yang sedang dimanipulasi.

`parentParameter` dipakai jika `__list` berbentuk objek berisi beberapa list (`{ [parentParameter]: [...] }`). Dipasangkan dengan `AdvanceSearch` dan `Pagination`/`LoadMore` (lihat [page.md](page.md) bagian 2).

#### Kapan request dikirim

Mengganti filter **tidak** memicu request. Perubahan filter hanya mengubah state `__search`, lewat `__actionChange` atau komponen `common/dataForm/*` dengan `isUseHook` di dalam `AdvanceSearch`. Request hanya dikirim oleh:

-   tombol **Search** di `AdvanceSearch` (submit `FormWrap` → `actions.pagination(1)`),
-   tombol clear (`__actionClear`),
-   pagination / load more (`__actionPagination(page)`),
-   fetch ulang data turunan backend setelah aksi (lihat "Setelah tambah, ubah, atau hapus"; list sendiri dimanipulasi, bukan di-fetch ulang).

**Jangan** memanggil `__actionGetData` atau `__actionPagination` di `onChange` filter, dan jangan membuat handler change sendiri yang langsung mengambil data. Aturan ini berlaku untuk semua list, termasuk isi tab setting.

#### API tanpa `search` / `page`

State pencarian hook **selalu** berisi `search: ''` dan `page: 1`, lalu seluruh state dikirim ke `urlAPI`. Jika API doc/Postman tidak menyebut param tersebut, jangan oper fungsi API langsung (`urlAPI: apiX.list`), karena request akan ikut membawa `?search=&page=1`. Buang dulu param yang tidak dikenal API:

```ts
// API menerima filter lain, tapi tidak menerima search & page
useDataListHook({
    urlAPI: ({ search, page, ...rest }) => apiSettingConfiguration.list(rest),
})

// API juga tidak menerima limit
useDataListHook({
    urlAPI: ({ search, page, limit, ...rest }) => apiX.list(rest),
})

// API tanpa param sama sekali
useDataListHook({
    urlAPI: () => apiX.list(),
})
```

-   `rest` tetap berisi `advancedSearch` dan nilai dari `__actionChange`. Jangan taruh param yang tidak dikenal API di `advancedSearch`.
-   Response tanpa `pagination` membuat `__pagination` bernilai `{}`. Jangan pasang `Pagination`/`LoadMore` dan jangan pakai `isLoadMore`.
-   `__actionPagination(1)` dan `__actionSubmit` tetap bisa dipakai untuk memuat ulang data, karena `page` dibuang sebelum request.
-   Lint aman: `@typescript-eslint/no-unused-vars` dimatikan di `eslint.config.js`.
-   Catat di spec bagian 8 (Kontrak API) bahwa endpoint tidak mendukung search/pagination.

### `useDataDetailHook<T>` — detail satu data

Config: `urlAPI`, `isCallAPI = true`, `isHideSidebar`, `triggerBy`, `isUseOld = true` (`__actionUpdate` menggabungkan dengan detail lama; `false` = ganti penuh).
Return: `__detail`, `__isLoading`, `__actionUpdate(newDetail)`, `__actionReload()`.

### `useNestedFormHook(formRequest, setFormRequest)` — state form

`_handleChange(name, value)`, `_handleChangeWithParent(name, value, parent)`, `_handleArrToggle(index, parent, newData)`, `_handleArrAddMulti`, `_handleArrChange`, `_handleArrChangeWithParent`, `_handleReset`.

### `useComponentInputConfigHook`

Dipakai internal oleh komponen `Form*`, `SelectOption*`, dan `Search*` untuk membaca value dari `WrapFormContext` atau dari props.

## 3. Hook Global Lain (`src/hook/`)

| Hook                                         | Fungsi                                                                                                                                                                                                                      | Return utama                                                                                                                                                      |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `useProfile.hook`                            | Profil user login (`authGetProfile`)                                                                                                                                                                                        | `__profile`, `__isLoading`, `__actionReloadProfile`                                                                                                               |
| `useUploadFileFormRequest.hook`              | Sinkronisasi `FormUploadFile` dengan form request. Opsi: `keyFormRequest = 'attachments'`, `externalFormRequest`, `withMimeType`, `withDeleted` (file dari server ditandai `deleted` saat dihapus), `isMulti`, `isLoadData` | `__dataFiles`, `__setDataFiles`, `__handleAddFiles`, `__handleSetDataFiles`, `__handleRemoveDataFile`                                                             |
| `useSearchFormRequest.hook`                  | Daftar item terpilih dari `Search*` di dalam search/form request                                                                                                                                                            | `__dataFormRequest`, `__actionAddFormRequest`, `__actionRemoveFormRequest`, `__actionEmptyFormRequest`                                                            |
| `useBranchOfficeFormRequest.hook`            | Pilih banyak branch office + "check all"                                                                                                                                                                                    | `__formRequestBranchOffice`, `__isCheckedAllCompanyOffice`, `__handleAddCompanyOffice`, `__handleRemoveCompanyOffice`, `__handleAddAllCompanyOffice`, ...         |
| `useDetailFormRequest.hook`                  | Ambil detail lalu isi form request                                                                                                                                                                                          | `__detailFormRequest`, `__isLoadingDetailFormRequest`, `__actionReloadFormRequest`                                                                                |
| `useDataDetailSearchParam.hook`              | Data terpilih dari URL search param                                                                                                                                                                                         | `__selectedDataDetail`, `__actionSetSearchParams`, `__actionUpdateSelectedData`                                                                                   |
| `useLocationState.hook`                      | Baca/simpan state di `location.state`                                                                                                                                                                                       |                                                                                                                                                                   |
| `useGetFileStorage(url, { isInitialFetch })` | Ambil file dari storage, deteksi tipe                                                                                                                                                                                       | `__fileUrl`, `__fileBlob`, `__isFileTypeImage`, `__isFileTypePDF`, `__handleGetFile`, `__handleGetOriginalFile`, ...                                              |
| `useChooseData.hook` (`useChooseDataHook`)   | Simpan satu data terpilih lalu jalankan `actions.nextStep(data)` (mis. buka modal konfirmasi)                                                                                                                               | `__data`, `__actions.chooseData(data)`, `__actions.setData`                                                                                                       |
| `useCRUDModalRequest.hook`                   | State modal add/edit master data: form request, detail, id terpilih, mode edit, buka/tutup modal (`modalCRUDId`, `emptyParam`, `mapDetailToFormRequest`)                                                                    | `__formRequest`, `__detailData`, `__selectedId`, `__isEdit`, `__setFormRequest`, `__actionAddModal`, `__actionUpdateModal`, `__actionCloseModal`, `__actionReset` |
| `useDualMode.hook`                           | Mode tampilan card/table per `page` + `feature`, disimpan di localStorage (`LS_SETTING_MODE`)                                                                                                                               | `__currentMode`, `__settingMode`, `__actionCurrentMode`                                                                                                           |

Pola hook domain/fitur baru:

-   Nama `use<Nama>Hook`, file `use<Nama>.hook.ts`
-   Menerima objek config/props
-   State internal dengan `useState`, fungsi internal `_getData`, `_handleXxx`
-   Return objek dengan key berawalan `__`; jika satu hook mengelola beberapa data, beri suffix singkatan (`__listXX`, `__isLoadingXX`)
-   Hook kalkulasi murni (ringkasan biaya, total, pajak) boleh tanpa state: hanya menghitung dari input dan mengembalikan hasilnya. Pisahkan dari hook form: `use<Nama>Form` untuk state, handler, dan submit; `use<Nama>Summary` untuk perhitungan yang menerima data dari hook form

## 4. Store Zustand (`store/`)

Dipakai untuk **data referensi** yang sering dipakai ulang (status, tipe, cabang, ...). Data diambil sekali lalu di-cache selama aplikasi berjalan.

```ts
// store/sales/useLeadStatus.store.ts
import { useLayoutEffect } from 'react'
import { isEmpty } from 'lodash'
import { useStore } from 'zustand'
import { DefaultConfigStore } from '@/type/store.type'
import { listLeadStatus } from '@/service/api/sales/lead.api'
import { configStoreWithAPI } from '../_config.store'

const configUseStore = configStoreWithAPI(listLeadStatus)

const defaultConfig: DefaultConfigStore = {
    isRunByDefault: true, // fetch otomatis saat dipakai
    isFormatList: true, // ubah ke { value, label }
    formatBy: ['id', 'name'], // key untuk value dan label
}

const useLeadStatusStore = (passConfig: DefaultConfigStore = {}) => {
    const config: DefaultConfigStore = { ...defaultConfig, ...passConfig }

    const { __list, __isLoading, __handleGet } = useStore(
        configUseStore,
        (state) => state,
    )

    const configList = () => {
        if (config.isFormatList) {
            return __list.map((vm) => ({
                value: vm[config.formatBy[0]],
                label: vm[config.formatBy[1]],
            }))
        }
        return __list
    }

    useLayoutEffect(() => {
        if (!__isLoading && isEmpty(__list) && config.isRunByDefault) {
            __handleGet()
        }
    }, [])

    return {
        __list: configList(),
        __isLoading,
        __handleGetDataStore: __handleGet,
    }
}

export default useLeadStatusStore
```

-   Membuat store baru: salin file di atas, ganti fungsi API di `configStoreWithAPI`, ganti nama hook. Simpan di root `store/` jika memakai API service project sendiri, atau `store/<service>/` jika memakai API service lain (lihat [folder-structure.md](folder-structure.md) bagian `store/`).
-   Jika API butuh filter tetap, bungkus: `configStoreWithAPI((search) => getCompanyOffice({ ...search, isPublish: ... }))` (lihat `useBranchOffice.store.ts`).
-   Lalu buat `common/dataForm/SelectOption<Nama>.tsx` jika dipakai sebagai dropdown.

State `configStoreWithAPI(urlAPI, parameterByList?)`: `__list`, `__multiList`, `__listOption`, `__isLoading`, `__isReload`, `__pagination`, `__search`, `__handleGet(key?)`, `__handleGetMultiList(search, key)`, `__handleReload(search)`, `__handleUpdate`.

Catatan memuat ulang store: `__handleGet` (diekspos sebagai `__handleGetDataStore`) **tidak** fetch ulang jika `__list` sudah terisi. Jika data perlu dimuat ulang setelah berubah (mis. setelah tambah/ubah/hapus di halaman setting), ekspos juga `__handleReloadDataStore: __handleReload` di hook store dan panggil itu. Untuk data yang dikelola di halaman yang sama dan harus langsung berubah, jangan pakai store (lihat [composition.md](composition.md) §5 no. 9).

Catatan `__handleGetMultiList` (menyimpan beberapa hasil berbeda per `key` di `__multiList`):

-   `__multiList` bertipe `any[]` tetapi dipakai sebagai objek `{ [key]: list }`.
-   Hasilnya juga menimpa `__list`, dan filter `search` yang dikirim tertinggal di `__search` sehingga ikut terpakai pada `__handleGet()` berikutnya.
-   Jika beberapa `key` dipanggil berbarengan, hasil yang datang terakhir bisa menimpa hasil `key` lain dengan `[]`.

### Store dengan filter dari backend (per key)

Dipakai jika dropdown butuh subset data referensi yang filternya didukung API (mis. status per grup `?groupId=`). Filter dikirim ke backend, bukan dilakukan dengan `filter()` di hook store. Contoh nyata: `useCategoryWOStore` di `gxone-fe-customer-management` dan `useSettingStatus.store.ts` di `gxone-fe-workspace-management`.

```ts
// Semua data
const configUseStore = configStoreWithAPI(get<Nama>)

// Per key: hasil disimpan di __multiList[groupId]
const configUseStoreByGroup = configStoreWithAPI(get<Nama>)

// Referensi tetap untuk list kosong (bukan `|| []` di dalam render)
const emptyList: <Nama>Response[] = []

const use<Nama>Store = (passConfig: <Nama>StoreConfig = {}) => {
    const config = { ...defaultConfig, ...passConfig }
    const groupId = config.groupId || null

    const { __list, __multiList, __isLoading, __handleGet, __handleGetMultiList } =
        useStore(groupId ? configUseStoreByGroup : configUseStore, (state) => state)

    // Dikembalikan apa adanya dari state store: referensi stabil
    const dataList = groupId ? __multiList[groupId] || emptyList : __list

    useLayoutEffect(() => {
        if (!config.isRunByDefault) return

        if (groupId) {
            __handleGetMultiList({ groupId }, groupId) // request hanya jika key belum ada
        } else if (!__isLoading && isEmpty(__list)) {
            __handleGet()
        }
    }, [groupId])

    // ... configList() memakai dataList
}
```

`<Nama>StoreConfig` = `DefaultConfigStore & { groupId?: number }`, ditaruh di `src/type/<domain>.type.ts`.

Aturan stabilitas (mencegah loop `Maximum update depth exceeded` di komponen yang memakai `__list` sebagai dependency `useEffect`):

-   Hook store mengembalikan array yang tersimpan di state apa adanya. **Jangan** `filter`/`map` di hook store untuk pemanggil `isFormatList: false`.
-   `isFormatList: true` tetap memakai `map`, sehingga hasilnya array baru setiap render. Komponen `common/dataForm/*` selalu memakai `isFormatList: false` dan memetakan opsi di `_configList()`.
-   Fallback list kosong memakai konstanta di level modul (`emptyList`), bukan `|| []` di dalam render.
-   Instance store per key dipisah dari instance "semua data" supaya `__search` yang tertinggal dari `__handleGetMultiList` tidak ikut terpakai di `__handleGet()` milik instance lain.
-   Risiko berbarengan di atas tetap berlaku: jangan memuat dua `key` berbeda dari instance yang sama secara bersamaan di satu halaman, atau terima risikonya dan catat di plan.
-   Tanpa `useCallback`, `useMemo`, atau `memo` (lihat [coding-standard.md](coding-standard.md) bagian TypeScript dan Lint).

**Jangan pakai store untuk state halaman** (list utama, form, data terpilih). Untuk itu pakai `useState` dan hook.

## 5. Context

### Global — `useGlobalPrivateContext()`

Disediakan oleh `MainLayoutWrap`. Isi:

-   Akses: `__roles`, `__permissions`, `__isLoadingAccess`, `__actions.reloadAccess()`
-   Profil: `__profile`, `__isLoadingProfile`, `__handleReloadProfile`
-   Tema: `__isDarkMode`, `__actions.toggleDarkMode(isDark)`. Ikut diperbarui saat `LS_MODE_THEME` berubah dari tab lain (event `storage`).
-   Layout: `__isSidebarSmall`, `__handleIsSidebar`, `__setTitleAll(navTitle, pageTitle?)`, `__titlePage`, `__titleNavbar`

Data akses diambil di `_getAccess` (saat ini masih kosong, lihat [page.md](page.md) bagian 1e) dan di-cache di localStorage (`LS_ROLES`, `LS_PERMISSION`). Refresh access dilakukan dari Navbar (`authRefreshAccess` → `__actions.reloadAccess()`).

### Form — `WrapFormContext` / `useHookContextForm()`

Menyalurkan `formRequest` dan `change` ke komponen `Form*`. Lihat [catalog.md](catalog.md) bagian 0.

### Data bersama di dalam fitur — `WrapBuildContext` / `useBuildContext`

Default untuk data yang dipakai beberapa container/tab dalam satu halaman: page memanggil hook-nya, lalu membagikan hasilnya lewat `WrapBuildContext` (`@/context/Build.context`). Consumer memakai `useBuildContext<Tipe>()`. Acuan: billing `page/setting/invoice/SettingInvoice.page.tsx`, customer `page/setting/blocking/SettingBlocking.page.tsx`, workspace `page/system/SystemDetail.page.tsx`.

```tsx
// <Fitur>Detail.page.tsx
const exampleDetail = useExampleDetailHook({ uuid: id })

return (
    <WrapBuildContext<ExampleDetailContextType> values={exampleDetail}>
        <ExampleDetailContainer />
    </WrapBuildContext>
)

// di container / komponen anak
const { __detail, __actionUpdateDetail } =
    useBuildContext<ExampleDetailContextType>()
```

-   Tipe nilai (`<Nama>ContextType`) di `page/<fitur>/type/`; hook di `page/<fitur>/hook/`.
-   **Context khusus baru** (`page/<fitur>/context/<Nama>.context.tsx` dengan `Wrap<Nama>Context` / `use<Nama>Context`) hanya untuk fitur besar yang butuh pengelolaan state bersama yang kompleks, mis. customer `CustomerContentContext` dan `ASAMonitoringSLContext` yang mengoper koneksi web-socket ke tiap container. **Konfirmasi ke user dulu** sebelum membuatnya; kasus kecil tetap memakai `WrapBuildContext`.

## 6. Config dan Konstanta

| Kebutuhan                                                        | File                                                                                |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Environment                                                      | `config/env.config.ts`                                                              |
| ID modal / off-canvas / tooltip                                  | `config/modal.config.ts`, `config/offCanvas.config.ts`, `config/tooltip.config.ts`  |
| Key localStorage                                                 | `config/localStorage.config.ts`                                                     |
| Role & permission                                                | `config/access.config.ts` (belum ada; buat di project turunan)                      |
| Option dropdown statis, pengecek status                          | `config/<domain>.config.ts` (`IS_<NAMA>(value)`)                                    |
| Builder objek (option, radio, tree, status style, render action) | `config/objectData.config.ts`                                                       |
| Builder tab                                                      | `config/objectNavTab.config.ts` (`objectTab`, `objectTabContent`)                   |
| Mode tampilan list                                               | `config/dualMode.config.ts` (`TABLE_MODE_KEY`, `CARD_MODE_KEY`, `IS_CARD_MODE`)     |
| Detail list & sort                                               | `config/objectList.config.ts` (`objectListDetail`, `sortDataBy*`, `IS_TYPE_FILE_*`) |
| Builder URL route & endpoint                                     | `config/base/objectPath.config.ts`                                                  |
| Tipe config                                                      | `config/type/config.type.ts`                                                        |

Pemetaan nilai (mis. ID status → className) memakai object `Record<key, value>` dengan fallback, **bukan** `switch` atau rantai `if`. `switch` hanya untuk alur aksi yang punya beberapa case (mis. submit draft / update / update draft di form invoice).

```ts
export const EXAMPLE_STATUS_CLASS_NAME: Record<number, string> = {
    [EXAMPLE_STATUS_PENDING_ID]: 'bg-status-yellow-500 text-black-100',
    [EXAMPLE_STATUS_APPROVED_ID]: 'bg-status-green-500',
}

export const exampleStatusClassName = (id?: number): string =>
    EXAMPLE_STATUS_CLASS_NAME[id ?? 0] ?? ''
```

## 7. Param (Default Payload)

```ts
// page/example/test/param/test.param.ts
export const testMainSearch: TestMainSearchType = {
    ...advanceSearchDateOneMonth, // dari @/param/advanceSearch.param
    companyOfficeIds: [],
    leadStatusIds: [],
}
```

Selalu `cloneDeep` saat dipakai sebagai initial state atau saat reset.

## 8. Helper yang Sering Dipakai

| Helper                                                                  | Fungsi                                                                                             |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `helper/base/condition.helper`                                          | `isSuccess`, `isResDataEmpty`, `isDarkMode`                                                        |
| `helper/condition.helper`                                               | `isShowPagination`, `isShowLoadMore`, `checkBooleanFormRequest`, `checkBooleanToStringFormRequest` |
| `helper/base/actionModal.helper`                                        | `actionModal(id, hidden)`                                                                          |
| `helper/actionOffCanvas.helper`                                         | `actionOffCanvas(id, hidden)`                                                                      |
| `helper/actionTooltip.helper`                                           | `actionTooltip(id, hidden)`                                                                        |
| `helper/actionDropdown.helper`                                          | `actionDropdown(id, hidden)`                                                                       |
| `helper/base/joinClassName.helper`                                      | gabung className                                                                                   |
| `helper/base/cjsDefault.helper`                                         | ambil default export paket CommonJS (komponen dari `react-phone-input-2`, `react-nestable`)        |
| `helper/base/notifyGeneral.helper`                                      | `notifySuccess`, `notifyError`, `notifyAPIError`                                                   |
| `helper/notifyToast.helper`                                             | toast Bootstrap (posisi, stack, `classNameHeader`)                                                 |
| `helper/base/localStorage.helper`                                       | `getLocalStorage`, `setLocalStorage`, `clearLocalStorage`                                          |
| `helper/format.helper`                                                  | `numberFormat`, `percentageFormat`, `isFormatEmailValid`                                           |
| `helper/currency.helper`, `helper/actionFormatDate.helper`              | format mata uang dan tanggal (`dateDifference`, `checkMaxMonthModalConfirm`)                       |
| `helper/actionListData.helper`                                          | `findDetailDataInList`, `showColumnAction`, `actionMultiChecked`                                   |
| `helper/fileUpload.helper`                                              | `formatFileSize`, `configFileUploadOrExisting`, `configSingleFileUploadOrExisting`                 |
| `helper/convertFormData.helper`                                         | `objectToFormData` untuk upload                                                                    |
| `helper/uuid.helper`, `helper/regex.helper`, `helper/treeSelect.helper` | UUID, regex koordinat, data tree                                                                   |
| `helper/env.helper`                                                     | `isBuildDevelopment`, `isBuildStaging`, `isBuildProduction`                                        |
