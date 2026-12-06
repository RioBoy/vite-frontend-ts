# Struktur Folder

## Root Project

```
boilerplate-vite-ts/
├── .claude/
│   ├── rules/core.md      # Aturan inti, selalu dimuat Claude Code
│   ├── settings.json      # Registrasi hook
│   ├── hooks/             # sdd-gate.mjs: konfirmasi saat src/ diubah tanpa plan Approved
│   └── skills/
│       ├── gx-coding/        # Aturan menulis kode: SKILL.md (routing) + references/ (folder ini)
│       ├── design-system/    # Komponen, token, pola tampilan (salinan, jangan diedit)
│       ├── sdd/              # Spec-Driven Development: prosedur per tahap, prinsip, template
│       ├── init-service/     # Inisialisasi service baru
│       ├── sync-boilerplate/ # Sinkron dari boilerplate (hanya /sync-boilerplate)
│       └── adopt-existing/   # Adopsi project lama ke boilerplate (hanya /adopt-existing)
├── docs/       # Index dokumentasi dan dokumen domain
│   ├── ai-assisted.md          # Katalog aturan, skill, hook, dan checker
│   ├── standard-exceptions.md  # Pengecualian standar milik project (dibaca checker)
│   ├── general-specs/  # PRD bersama BE, FE, mobile (read-only)
│   └── specs/          # Spec milik project: 000-project dan NNN-<scope>
├── public/     # Aset statis yang disalin apa adanya saat build
├── src/        # Kode aplikasi
├── check-standard.mjs  # Checker standar (npm run check:standard)
├── CLAUDE.md   # Instruksi untuk AI assistant
└── README.md   # Instalasi, Module Federation, konvensi nama service
```

## Root `src/`

```
src/
├── asset/       # Gambar dan tema SCSS
├── common/      # Komponen bersama yang punya logika (store, context, API)
├── component/   # Komponen UI generik (tanpa logika bisnis)
├── config/      # Env, konstanta, ID modal/off-canvas/tooltip, object builder
├── context/     # React context global
├── helper/      # Fungsi utilitas
├── hook/        # Custom hook global
├── page/        # Halaman per fitur
├── param/       # Nilai default payload/search global
├── path/        # Definisi URL route per fitur
├── root/        # Protected route
├── route/       # Kelompok route (mis. route publik auth)
├── schema/      # Kosong; untuk schema data/validasi jika dibutuhkan
├── service/     # API (axios); socket masih kosong
├── store/       # Zustand store data referensi
├── type/        # Tipe TypeScript global per domain
├── App.tsx      # Daftar route
├── ShareApp.tsx # Entry Module Federation
├── main.tsx     # Entry standalone
└── vite-env.d.ts
```

## Penjelasan Tiap Folder

### `asset/`

-   `image/`: `background/`, `default/` (gambar fallback), `icon/` (ikon file PDF/Word/Excel, dll), `logo/`, `splashScreen/`
-   `theme/theme-config.scss`: entry style. Berisi nama wrapper tema service (`$theme-main-wrapper`) dan style custom di dalam class wrapper.
-   `theme/custom/`: override dengan nama `_<nama>.custom.scss` (`_color-status`, `_config-svg`, `_datepicker-dev`, `_tree-select`).

### `component/` — UI generik

Komponen murni tampilan yang bisa dipakai di mana saja. Tidak memanggil API dan tidak membaca store. Setiap subfolder punya `type/` sendiri.

Daftar komponen per folder beserta statusnya ada di skill `design-system` (`references/components-index.md`); komponen yang hanya ada di project di [catalog.md](catalog.md).

-   `card/`, `form/`, `general/`, `loading/`, `offCanvas/`: Komponen tampilan per jenis
-   `modal/`: `ModalMiddle` (dasar semua modal) dan turunannya
-   `layout/`: Navbar, sidebar, layout route dan permission, halaman status. Menu sidebar di `_menu/Main.menu.tsx`, menu tambah cepat di `_menu/ShortAddDropdown.menu.tsx`
-   `wrapping/`: Pembungkus aplikasi: `MainLayout.wrap`, `Form.wrap`, `PrivatePage.wrap`, `AppRoute.wrap`, `ErrorBoundary`
-   `_customDev/`: Komponen kecil buatan internal (`HyperLink`, `PreviewFileLink`)

### `common/` — komponen bersama dengan logika

Komponen yang dipakai lintas fitur dan boleh membaca store, context, atau memanggil API.

-   `dataForm/`: Input yang datanya dari API/store: `SelectOption<Nama>`, `SelectTreeOption<Nama>`, `Search<Nama>` (termasuk `SearchPlaces` Google Places). Yang khusus project di [catalog.md](catalog.md) bagian 2
-   `misc/`: Komponen berlogika lintas fitur: form CRUD di modal/off-canvas, konfirmasi hapus, tombol aksi, preview/upload file, Google Map, chart, `BadgeStatus`, modal auth global
-   `table/`: Tabel berlogika (`TableTheme.logic`, `TableRowTheme.logic`)
-   `list/`: Grid/list label–nilai (`HorizontalLoopData.logic`, `VerticalLoopData.logic`)
-   `dataPage/`: Kosong. Untuk komponen satu domain yang dipakai beberapa page: `dataPage/<domain>/{component,param,type}`

### `config/`

| File                                                                                                                           | Isi                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `env.config.ts`                                                                                                                | **Satu-satunya** tempat membaca `import.meta.env`                                              |
| `modal.config.ts` / `offCanvas.config.ts` / `tooltip.config.ts`                                                                | ID modal (`MD...`), off-canvas (`OC...`), tooltip (`Tooltip...`)                               |
| `localStorage.config.ts`                                                                                                       | Key localStorage (`LS_...`)                                                                    |
| `pagination.config.ts`                                                                                                         | `configDefaultPagination`                                                                      |
| `advanceSearch.config.ts`                                                                                                      | Konstanta `AdvanceSearch` (restore state, dll)                                                 |
| `objectData.config.ts`, `objectList.config.ts`, `objectNavTab.config.ts`, `objectValue.config.ts`, `objectPassState.config.ts` | Builder objek (option select, radio, tree, status style, tab, detail list, sort)               |
| `storage.config.ts`                                                                                                            | Deteksi tipe file (`isUrlImage`, `isUrlPDF`, `isBlob*`), `downloadBlob`, header storage        |
| `apiKey.config.ts`                                                                                                             | `GOOGLE_MAP_API_KEY`                                                                           |
| `copyClipboard.config.ts`, `product.config.ts`, `serviceLoc.config.ts`, `treeSelect.config.ts`, `logoPath.config.ts`           | Konfigurasi per topik                                                                          |
| `dualMode.config.ts`                                                                                                           | Mode tampilan list untuk `useDualModeHook` (`TABLE_MODE_KEY`, `CARD_MODE_KEY`, `IS_CARD_MODE`) |
| `base/objectPath.config.ts`                                                                                                    | `objectPathMenu` (route) dan `objectPathEndPointAPI` (endpoint)                                |
| `base/themeMode.config.ts`, `base/avatarStyle.config.ts`, `base/objectValue.config.ts`                                         | Konfigurasi inti                                                                               |
| `type/config.type.ts`                                                                                                          | Tipe untuk config (`PermissionConfig`, `Obj*`)                                                 |
| `test.config.ts`, `dummy.config.ts`                                                                                            | Hanya untuk `page/example`                                                                     |

Belum ada `access.config.ts` (role/permission). Buat saat project turunan membutuhkannya.

### `context/`

-   `GlobalPrivate.context.tsx`: profil, roles, permissions, judul halaman, sidebar, dark mode. Diakses lewat `useGlobalPrivateContext()`.
-   `Form.context.tsx`: `WrapFormContext` dan `useHookContextForm`. Dipakai komponen `Form*` untuk membaca value dan memanggil `change` tanpa prop drilling.
-   `Build.context.tsx`: `WrapBuildContext` / `useBuildContext<T>()` generik. Default untuk membagikan data di dalam satu fitur (lihat [api-state-data-flow.md](api-state-data-flow.md) bagian 5).

### `helper/`

Fungsi murni, satu file per topik:

| File                                                                                                  | Isi                                                                                                |
| ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `actionFormatDate.helper.ts`                                                                          | Format tanggal, `dateDifference`, `checkMaxMonthModalConfirm`                                      |
| `actionOffCanvas.helper.ts`, `actionTooltip.helper.ts`, `actionDropdown.helper.ts`                    | Buka/tutup komponen Bootstrap                                                                      |
| `actionEvent.helper.ts`, `actionCopy.helper.ts`, `actionDOM.helper.ts`, `actionSidebar.helper.ts`     | Event, salin teks, scroll, sidebar kedua (`secondSidebar`, `removeSecondSidebar`)                  |
| `actionListData.helper.ts`                                                                            | `findDetailDataInList`, `showColumnAction`, `actionMultiChecked`                                   |
| `actionRemoveBaseApiUrl.helper.ts`                                                                    | Buang base URL API/storage dari path                                                               |
| `condition.helper.ts`                                                                                 | `isShowPagination`, `isShowLoadMore`, `checkBooleanFormRequest`, `checkBooleanToStringFormRequest` |
| `format.helper.ts`, `currency.helper.ts`, `regex.helper.ts`, `uuid.helper.ts`, `treeSelect.helper.ts` | Format angka/email, mata uang, regex koordinat, UUID, data tree                                    |
| `fileUpload.helper.ts`, `convertFormData.helper.ts`                                                   | Upload file, `formatFileSize`, object → FormData                                                   |
| `color.helper.ts`                                                                                     | `backgroundColorAndColorMapping` (warna badge dari color mapping), `formatGroupOptionColor`        |
| `notifyToast.helper.ts`                                                                               | Toast Bootstrap                                                                                    |
| `chartJS.helper.ts`, `product.helper.ts`, `openMapLocation.ts`, `env.helper.ts`                       | Lain-lain                                                                                          |

`helper/base/` berisi helper inti: `api.helper.ts` (wrapper axios), `actionModal.helper.ts`, `condition.helper.ts` (`isSuccess`, `isResDataEmpty`, `isDarkMode`), `joinClassName.helper.ts`, `localStorage.helper.ts`, `notifyGeneral.helper.ts`, `manageAuth.helper.ts`, `loadBootstrap.helper.ts`, `actionThemeMode.helper.ts`, `actionSettingLayout.helper.ts`, `actionSidebar.helper.ts` (sidebar utama: `hideSidebar`, `showSidebar`), `pathFile.helper.ts`, dll.

### `hook/`

-   `hook/base/`: hook generik. `useDataList.hook` (list + search + pagination), `useDataDetail.hook` (detail), `useNestedForm.hook` (ubah form request), `useComponentInputConfig.hook` (dipakai komponen form)
-   `hook/*.hook.ts`: `useProfile`, `useSearchFormRequest`, `useUploadFileFormRequest`, `useBranchOfficeFormRequest`, `useDetailFormRequest`, `useDataDetailSearchParam`, `useLocationState`, `useGetFileStorage`, `useChooseData`, `useCRUDModalRequest`, `useDualMode`
-   `hook/type/hook.type.ts`: tipe hook (`SearchInFace`, `PaginationInFace`, `ConfigList`, ...)

### `page/`

Satu folder per fitur. Bawaan: `auth/` (login dev), `dashboard/`, `example/test/` (contoh page list), `example/nestable/`.

### `param/`

Nilai default global: `advanceSearch.param.ts` (`advanceSearchDateOneMonth`), `setting.param.ts`.

### `path/`

Satu file per fitur, `<fitur>.path.ts`. Pakai `objectPathMenu('<url>')` (menghasilkan `main`, `add`, `detail(id)`, `edit(id)`) atau `pathBasenameRoute('<url>')` untuk satu path. Keduanya diberi prefix `ROUTE_APP`.

### `root/`

`Protected.root.tsx`: redirect ke halaman login jika `ls_token` kosong.

### `route/`

Kelompok route yang dipasang di `App.tsx` sebagai fungsi yang mengembalikan `<Route>`. Saat ini `Auth.route.tsx` (route publik, hanya saat development).

### `service/`

-   `api/_config.api.ts`: fungsi `_shapeMethod*` dan `_shapeObjectMethodCRUD`
-   `api/_endPoint.api.ts`: endpoint service utama project (`BASE_API` atau `BASE_API_<SERVICE>` milik service ini)
-   `api/<domain>.api.ts`: fungsi API service utama project, langsung di root `api/` tanpa subfolder
-   `api/<service>/`: satu subfolder per service backend **lain** (`auth/`, `business/`, `enterprise/`, `humanResource/`, `inventory/`, `network/`, `sales/`, `storage/`), masing-masing dengan `_<service>.endPoint.ts` dan `<domain>.api.ts`
-   `api/type/config.type.ts`: `UrlCRUDType`
-   `socket/`: kosong

### `store/`

Zustand store data referensi. `_config.store.ts` berisi `configStoreWithAPI`.

-   Store yang memakai API service project sendiri (ruang lingkup service ini) langsung di root `store/`, tanpa subfolder (mis. `useBranchOffice.store.ts`).
-   Subfolder `store/<service>/` hanya untuk store yang memakai API service lain (mis. `store/sales/`, `store/business/`, `store/billing/`).

### `type/`

Tipe global per domain: `form.type.ts`, `store.type.ts`, `resultAPI.type.ts` (`APIResponse`, `APICreatedBy`, `APIDefaultData`), `advanceSearch.type.ts`, `employee.type.ts`, `product.type.ts`, `serviceLoc.type.ts`, `priority.type.ts`, `itemWarehouse.type.ts`, `network.type.ts`, `setting.type.ts`, `dataList.type.ts`.

`src/type/` **hanya** untuk tipe yang dipakai lintas domain: tipe dasar (`resultAPI`, `form`, `store`) dan response entitas service lain yang dipakai banyak fitur (`employee`, `product`, `serviceLoc`). Tipe milik satu domain tetap di `type/` folder pemiliknya (`page/<fitur>/type/`, `common/dataForm/type/`, `common/dataPage/<domain>/type/`), **walaupun** ada fitur lain yang ikut memakainya. Fitur lain itu memakai tipe dari sumber data bersamanya (lihat [composition.md](composition.md) §5 no. 14), bukan memindahkan tipe ke `src/type/`.

## Struktur Satu Fitur

### Fitur sederhana (contoh `page/example/test/`)

```
test/
├── ExampleTest.page.tsx       # Entry halaman (default export)
├── component/
│   └── TestTableData.tsx      # Komponen khusus fitur
├── param/
│   └── test.param.ts          # Default search / payload
└── type/
    └── test.type.ts           # Props, response, payload
```

### Fitur besar (beberapa tab/menu dalam satu halaman)

```
<fitur>/
├── <Fitur>.page.tsx
├── container/                  # Satu container per tab/menu
│   └── <tab>/
│       ├── <Tab>.container.tsx
│       └── type/<tab>Container.type.ts
├── component/                  # Isi tiap container
│   └── <tab>/
│       ├── <Nama>.<tab>.tsx    # mis. Activation.home.tsx → ActivationHome
│       ├── component/          # Komponen kecil (modal, off-canvas, tabel)
│       ├── param/
│       └── type/
├── common/dataForm/            # Input khusus fitur
├── context/                    # Hanya fitur besar dengan state bersama kompleks (mis. web-socket), setelah konfirmasi user; selain itu WrapBuildContext
├── hook/                       # Hook fitur
└── type/                       # Tipe level fitur
```

Alur render: `<Fitur>.page` → `WrapBuildContext` (atau context fitur) → `container/<tab>/<Tab>.container` → `component/<tab>/<Nama>.<tab>` → `component/<tab>/component/*`.

## Di Mana Menaruh Kode Baru

| Kode baru                                   | Lokasi                                                                                    |
| ------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Hanya dipakai satu sub-fitur                | `page/<fitur>/component/<sub>/component/`                                                 |
| Dipakai beberapa sub-fitur dalam satu fitur | `page/<fitur>/component/` atau `page/<fitur>/common/`                                     |
| Dipakai beberapa fitur, domain spesifik     | `common/dataPage/<domain>/`                                                               |
| Input yang ambil data dari API/store        | `common/dataForm/`                                                                        |
| UI generik tanpa logika bisnis              | `component/<kategori>/`                                                                   |
| Tipe                                        | `type/` di folder pemiliknya; `src/type/` hanya untuk tipe lintas domain (bagian `type/`) |
| Default payload                             | `param/` di folder yang sama; global di `src/param/`                                      |
| Konstanta / ID modal / env                  | `src/config/` (kecuali `id`/key tab `CardNavTab`: literal di JSX)                         |
| Endpoint & fungsi API                       | `src/service/api/<service>/`                                                              |

Arah dependensi: `page/<fitur>/` boleh mengimpor dari `common/`, `component/`, `config/`, `helper/`, `hook/`, `store/`, `type/`, `service/`; **tidak sebaliknya**. `config/`, `helper/`, `hook/`, `store/`, dan `common/` tidak mengimpor dari `@/page/<fitur>` (tipe, param, maupun komponen). Jika butuh tipe/param fitur, pindahkan ke `common/dataPage/<domain>/` atau beri tipe struktural.
