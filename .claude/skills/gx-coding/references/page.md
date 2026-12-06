# Cara Membuat Page dan Component

Contoh di dokumen ini mengikuti `page/example/test/` (page list) dan komponen di `component/` serta `common/`. Baca file asli tersebut sebagai referensi lengkap.

Memilih wadah (halaman, modal, off-canvas), judul halaman, dan susunan komponen per jenis halaman: [composition.md](composition.md).

## 1. Menambah Page Baru

Contoh: fitur `exampleFeature` di URL `<ROUTE_APP>/example-feature`.

### a. Path — `src/path/exampleFeature.path.ts`

```ts
import { objectPathMenu } from '@/config/base/objectPath.config'

const exampleFeaturePath = objectPathMenu('example-feature')

export default exampleFeaturePath
```

-   `objectPathMenu(name)` menghasilkan `main`, `add`, `detail(id)` (`<main>/<id>/detail`), dan `edit(id)` (`<main>/<id>/edit`), semuanya dengan prefix `ROUTE_APP` (kosong di varian standalone, `/<service>` di varian `mfe`).
-   Untuk satu path saja: `pathBasenameRoute('dashboard')` (lihat `path/dashboard.path.ts`).
-   Beberapa sub-menu dalam satu fitur: kumpulkan dalam satu objek (lihat `path/example.path.ts`).

### b. Folder fitur

```
src/page/exampleFeature/
├── ExampleFeature.page.tsx
├── component/
├── param/exampleFeature.param.ts
└── type/exampleFeature.type.ts
```

### c. Route — `src/App.tsx`

```tsx
const ExampleFeaturePage = lazy(
    () => import('@/page/exampleFeature/ExampleFeature.page'),
)

// di dalam <Route element={<MainLayoutWrap />}>
<Route
    path={actionRemoveBaseURLHelper(exampleFeaturePath.main)}
    element={
        <SuspenseLayout
            titlePage="<Nama Service>"
            titleNavbar="Example Feature"
            isCheckPermission={false}>
            <ExampleFeaturePage />
        </SuspenseLayout>
    }
/>
```

`actionRemoveBaseURLHelper` membuang prefix `ROUTE_APP` karena `App` sudah dirender di bawah `ROUTE_APP/*`. Di varian standalone `ROUTE_APP` kosong sehingga path tidak berubah; helper tetap dipakai supaya kode sama di kedua varian.

Opsi akses di `SuspenseLayout` (diteruskan ke `WrapPermissionLayout`):

-   `permission="<key>"`: lolos jika `__permissions[key]` bernilai true
-   `role="<key>"`: lolos jika `__roles[key]` bernilai true
-   `isOtherCheckBy={({ roles, permissions }) => boolean}`: cek custom (boleh juga string/boolean)
-   `isCheckPermission={false}`: tanpa pengecekan (dipakai semua route contoh karena data akses belum aktif)

Route publik (tanpa layout utama) dikelompokkan di `src/route/<Nama>.route.tsx`, lalu dipanggil di `App.tsx` seperti `AuthRoute()`.

### d. Menu sidebar — `src/component/layout/_menu/Main.menu.tsx`

```tsx
return (
    <>
        <li className="">
            <LinkMenu
                name="Example Feature"
                icon={<Home variant="Bulk" />}
                to={exampleFeaturePath.main}
            />
        </li>

        {/* Menu dengan sub-menu */}
        <li className="submenu-dropdown">
            <LinkMenuDropdown
                name="Example"
                to={examplePath.main}
                icon={<VoiceCricle variant="Bulk" />}
                idControl="example"
                subMenus={[
                    _configParamSubMenu('Test', examplePath.test.main),
                    _configParamSubMenu('Nestable', examplePath.nestable.main),
                ]}
            />
        </li>
    </>
)
```

Untuk menyembunyikan menu berdasarkan akses, bungkus item dengan kondisi dari `__permissions` / `__roles` (`useGlobalPrivateContext()`).

### e. Permission

Boilerplate belum punya data akses aktif:

-   `config/access.config.ts` belum ada.
-   `_getAccess` di `context/GlobalPrivate.context.tsx` masih memakai data kosong; pemanggilan API akses dikomentari.

Langkah di project turunan:

1. Buat endpoint dan fungsi API akses (mis. `service/api/access.api.ts` → `get<Service>RoleAndPermission`).
2. Di `_getAccess`, ganti `const dataBusiness: any = []` dengan pemanggilan API tersebut (pola ada di komentar). Hasil `roles` dan `permissions` disimpan ke context dan localStorage (`LS_ROLES`, `LS_PERMISSION`).
3. Buat `config/access.config.ts` berisi `accessRoles` dan `accessPermissions`. Tipe `PermissionConfig` (`all`, `view`, `create`, `update`, `delete`) sudah ada di `config/type/config.type.ts`.
4. Pakai di route (`permission={accessPermissions.<fitur>.view}`), menu, dan komponen (bagian 3).

## 2. Page dengan List Data (pola paling umum)

Acuan: `page/example/test/ExampleTest.page.tsx`.

```tsx
import { cloneDeep } from 'lodash'
import useDataListHook from '@/hook/base/useDataList.hook'
import CardListData from '@/component/card/CardListData'
import AdvanceSearch from '@/component/general/AdvanceSearch'
import Pagination from '@/component/general/Pagination'
import { configDefaultPagination } from '@/config/pagination.config'
import { isShowPagination } from '@/helper/condition.helper'
import { apiExampleFeature } from '@/service/api/<service>/exampleFeature.api'
import { exampleFeatureSearch } from './param/exampleFeature.param'
import ExampleFeatureTable from './component/ExampleFeatureTable'

const ExampleFeaturePage = () => {
    const {
        __list,
        __search,
        __isLoading,
        __pagination,
        __actionPagination,
        __actionClear,
        __actionChange,

        __countAdvance,
        __isUseSearch,
        __actionCountAdvance,
        __actionSetIsUseSearch,
        __actionClearCount,
    } = useDataListHook({
        urlAPI: apiExampleFeature.list,
        advancedSearch: { ...cloneDeep(exampleFeatureSearch) },
    })

    return (
        <CardListData title="Example Feature">
            <AdvanceSearch
                formRequest={__search}
                countAdvance={__countAdvance}
                isUseSearch={__isUseSearch}
                isLoading={__isLoading}
                isUsePrevState
                actions={{
                    clear: __actionClear,
                    pagination: __actionPagination,
                    change: __actionChange,
                    countAdvance: __actionCountAdvance,
                    setIsUseSearch: __actionSetIsUseSearch,
                    clearCount: __actionClearCount,
                }}
                isStatus={false}
                isAdvance={false}
            />

            <ExampleFeatureTable list={__list} isLoading={__isLoading} />

            {isShowPagination(__isLoading, __list, __pagination) ? (
                <Pagination
                    onMove={(step) => __actionPagination(step)}
                    className="mt-2"
                    pagination={configDefaultPagination(
                        __pagination,
                        'totalPage',
                    )}
                />
            ) : null}
        </CardListData>
    )
}

export default ExampleFeaturePage
```

Tabel memakai `TableThemeLogic` dan `TblPointData` (acuan: `page/example/test/component/TestTableData.tsx`):

```tsx
<div className="row overflow-y position-relative">
    <div className="col-md-12">
        <TableThemeLogic
            className="tbl-last-no-border"
            ths={['Name', { content: 'Info', className: 'w-20' }, '']}
            isLoading={isLoading}
            isWrapHeader>
            {list.map((vm: ExampleFeatureResponse, index) => (
                <tr key={index}>
                    <td>
                        <TblPointData
                            title="Name"
                            value={vm.name || '-'}
                            className="mb-0"
                        />
                    </td>
                    <td>...</td>
                    <td>
                        {/* tombol aksi, lihat modal-offcanvas.md bagian 3 */}
                    </td>
                </tr>
            ))}
        </TableThemeLogic>
    </div>
</div>
```

-   Infinite scroll: `useDataListHook({ isLoadMore: true })` lalu `LoadMore` + `isShowLoadMore(__list, __pagination)`.
-   Ubah list tanpa fetch ulang setelah add/edit/hapus: `__actionAdd`, `__actionUpdate`, `__actionRemove` (lihat [api-state-data-flow.md](api-state-data-flow.md)).

### Mode tampilan card/table

Jika list perlu dua tampilan, pakai `useDualModeHook`. Pilihan mode disimpan per `page` + `feature` di localStorage (`LS_SETTING_MODE`), jadi tetap sama saat halaman dibuka lagi.

```tsx
const { __currentMode, __actionCurrentMode } = useDualModeHook({
    page: EXAMPLE_PAGE_KEY, // key page/feature didefinisikan di config project
    feature: EXAMPLE_FEATURE_KEY,
    initialMode: CARD_MODE_KEY,
    allowedMode: [CARD_MODE_KEY, TABLE_MODE_KEY],
})

<BtnPrimary handle={__actionCurrentMode} className="btn-sm" isOutline>
    {IS_CARD_MODE(__currentMode.mode) ? 'Table Mode' : 'Card Mode'}
</BtnPrimary>

{IS_CARD_MODE(__currentMode.mode) ? <ExampleFeatureCard ... /> : <ExampleFeatureTable ... />}
```

`TABLE_MODE_KEY`, `CARD_MODE_KEY`, dan `IS_CARD_MODE` ada di `config/dualMode.config.ts`. Tombol toggle bergantian di antara dua nilai `allowedMode`.

## 3. Cek Permission dan Tema di Dalam Komponen

```tsx
const { __permissions, __roles, __isDarkMode } = useGlobalPrivateContext()

const canDownload = __permissions[accessPermissions.exampleFeature.download]
const isAdmin = __roles[accessRoles.admin]

return canDownload ? <BtnPrimary className="btn-sm">Download</BtnPrimary> : null
```

-   `accessPermissions` / `accessRoles` dibuat di project turunan (bagian 1e).
-   `__isDarkMode` berubah saat tema diganti dari Navbar (`__actions.toggleDarkMode`). Pakai untuk komponen yang perlu render ulang mengikuti tema (mis. warna chart).

## Checklist Component / Page Baru

-   [ ] File dan komponen diberi nama sesuai [coding-standard.md](coding-standard.md)
-   [ ] Props punya tipe di `type/`, dengan default di destructuring
-   [ ] Callback dikumpulkan di `actions`; prop class memakai awalan `className`
-   [ ] Urutan import sesuai [coding-standard.md](coding-standard.md) bagian Import; import luar modul memakai `@/`, tanpa ekstensi
-   [ ] Env baru lewat `config/env.config.ts`
-   [ ] ID modal / off-canvas / tooltip ditambahkan di `src/config/`
-   [ ] Modal dan off-canvas dirender di dalam `CreatePortalLayout`
-   [ ] Page baru: path, route di `App.tsx`, menu di `Main.menu.tsx`, permission (jika data akses sudah aktif)
-   [ ] File yang diubah lolos Prettier, `tsc`, dan tidak menambah masalah lint
