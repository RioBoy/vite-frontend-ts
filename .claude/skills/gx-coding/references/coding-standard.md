# Standar Penulisan Kode

Path file di aturan ini (`.claude/rules/core.md` dan reference skill `gx-coding`) relatif terhadap `src/` (mis. `page/example/...` berarti `src/page/example/...`), kecuali yang jelas berada di root project seperti `vite.config.ts`, `.env*`, atau `README.md`.

Jika `page/example/` sudah dihapus saat inisialisasi, file acuan contoh (mis. `page/example/test/ExampleTest.page.tsx`) dibaca dari remote boilerplate: `git show boilerplate/<branch>:src/page/example/test/ExampleTest.page.tsx`. Remote `boilerplate` ditambahkan lewat langkah 1 skill `sync-boilerplate`.

## Format (Prettier)

Konfigurasi `.prettierrc.json`:

```json
{
    "tabWidth": 4,
    "singleQuote": true,
    "semi": false,
    "bracketSameLine": true,
    "bracketSpacing": true
}
```

-   Indentasi 4 spasi, single quote, tanpa titik koma
-   `>` penutup tag JSX berada di baris terakhir props (`bracketSameLine`)
-   Setiap kali mengedit file, format **file itu saja** (`npx prettier --write <file>`). Jangan menjalankan `npm run format` untuk seluruh project.
-   Sekitar 23 file lama belum lolos Prettier (sebagian besar indentasi 3 spasi, mis. `config/modal.config.ts`, `type/store.type.ts`, beberapa file di `helper/base/` dan `asset/theme/custom/`). File tersebut dibiarkan selama tidak diedit. Jika satu file di antaranya diedit, format file itu saja; file lain tetap dibiarkan.
-   Baris panjang yang sengaja tidak ingin dipecah diberi `// prettier-ignore`

```tsx
<BtnPrimary
    type="submit"
    className="btn-sm mt-0"
    isLoading={isLoading}
    handle={_handleSubmitSearch}>
    Search
</BtnPrimary>
```

## Penamaan File

| Jenis                 | Pola                      | Contoh                               |
| --------------------- | ------------------------- | ------------------------------------ |
| Page                  | `<Nama>.page.tsx`         | `ExampleTest.page.tsx`               |
| Container             | `<Nama>.container.tsx`    | `Home.container.tsx`                 |
| Component sub-fitur   | `<Nama>.<subfitur>.tsx`   | `Activation.home.tsx`                |
| Component biasa       | `<Nama>.tsx` (PascalCase) | `TestTableData.tsx`                  |
| Component berlogika   | `<Nama>.logic.tsx`        | `TableTheme.logic.tsx`               |
| Layout                | `<Nama>.layout.tsx`       | `Suspense.layout.tsx`                |
| Wrapper               | `<Nama>.wrap.tsx`         | `Form.wrap.tsx`                      |
| Menu                  | `<Nama>.menu.tsx`         | `Main.menu.tsx`                      |
| Route group           | `<Nama>.route.tsx`        | `Auth.route.tsx`                     |
| Hook                  | `use<Nama>.hook.ts`       | `useLogin.hook.ts`                   |
| Store                 | `use<Nama>.store.ts`      | `useLeadStatus.store.ts`             |
| Context               | `<Nama>.context.tsx`      | `GlobalPrivate.context.tsx`          |
| API                   | `<domain>.api.ts`         | `lead.api.ts`                        |
| Endpoint              | `_<service>.endPoint.ts`  | `_sales.endPoint.ts`                 |
| Config                | `<domain>.config.ts`      | `storage.config.ts`                  |
| Helper                | `<topik>.helper.ts`       | `format.helper.ts`                   |
| Param                 | `<domain>.param.ts`       | `test.param.ts`                      |
| Path                  | `<fitur>.path.ts`         | `example.path.ts`                    |
| Type                  | `<domain>.type.ts`        | `test.type.ts`                       |
| File inti/konfigurasi | awalan `_`                | `_config.api.ts`, `_config.store.ts` |

Nama folder memakai camelCase (`humanResource`, `dataForm`). Folder default payload bernama `param/` (bukan `params/`).

## Penamaan di Dalam Kode

### Komponen dan hook

-   Komponen: PascalCase, sama dengan nama file tanpa akhiran. Page diberi akhiran `Page` (`ExampleTestPage`), container `Container`, komponen sub-fitur diberi nama sub-fitur di belakang (`ActivationHome`), logic `Logic` (`TableThemeLogic`), layout `Layout`.
-   Hook: `use<Nama>Hook` (`useDataListHook`, `useLoginHook`).
-   Store: `use<Nama>Store` (`useLeadStatusStore`).
-   Context: `Wrap<Nama>Context` untuk provider, `use<Nama>Context` untuk consumer. Context fitur baru hanya setelah konfirmasi user; default `WrapBuildContext` (lihat [api-state-data-flow.md](api-state-data-flow.md) bagian 5).

### Fungsi

-   Handler di dalam komponen/hook: `_handle<Aksi>` (`_handleSubmit`, `_handleToggleDarkMode`).
-   Fungsi internal lain di dalam hook: awalan `_` (`_getData`, `_change`, `_pagination`).
-   Helper internal di file helper/config yang tidak diekspor: awalan `_` (`_configParamSubMenu`, `_mapFileConfig`).
-   Fungsi yang membuat konfigurasi: `config<Nama>` (`configDefaultPagination`, `configStoreWithAPI`).

### Nilai yang dikembalikan hook/store/context

Diawali `__` (dua underscore) supaya jelas berasal dari hook:

```ts
const {
    __list,
    __isLoading,
    __search,
    __pagination,
    __actionPagination,
    __actionChange,
} = useDataListHook({ urlAPI: apiLead.list })
```

-   Data: `__list`, `__detail`, `__profile`
-   Status: `__isLoading`, `__isLoadingAccess`
-   Aksi: `__action<Nama>` (`__actionReload`, `__actionRemove`) atau `__handle<Nama>`

### Props

-   Callback dari parent dikumpulkan di prop `actions` (`actions.click`, `actions.change`, `actions.closeModal`), bukan prop `onXxx` terpisah.
-   Prop boolean diawali `is` / `with` (`isLoading`, `isHideClose`, `isUseDefaultTitle`, `withSearchPlace`).
-   **Prop class memakai awalan `className`**: `className`, `classNameHeader`, `classNameBody`, `classNameInput`, `classNameModalDialog`, `classNameThumbnail`, `classNameColumnRight`, dst.
    -   Jangan pakai pola `<prefix>Class` / `<prefix>ClassName` (`extraClass`, `inputClass`, `headerClassName`).
    -   Pengecualian: prop milik library yang diteruskan apa adanya (`buttonClass` vanillajs-datepicker, `inputClass` react-phone-input-2, `popupClassName` antd) dan variabel lokal (`configBtnClass`, `placementClass`).
    -   Flag boolean seperti `isUseDefaultClassName` tetap boleh.
-   Modal/off-canvas yang bisa ditutup lewat backdrop memakai prop `isCloseAnywhere` (bukan `isCloseAnyWay`).

### Konstanta

| Jenis             | Pola                                             | Contoh                               |
| ----------------- | ------------------------------------------------ | ------------------------------------ |
| ID modal          | `MD<Fitur><Nama>`                                | `MDGeneralPreviewFile`               |
| ID off-canvas     | `OC<Fitur><Nama>`                                | `OCGeneralFormCRUD`                  |
| ID tooltip        | `Tooltip<Fitur><Nama>`                           | `TooltipGeneral`                     |
| Key localStorage  | `LS_<NAMA>`                                      | `LS_TOKEN`                           |
| Env               | `UPPER_SNAKE_CASE` di `env.config.ts`            | `BASE_API_SALES_MANAGEMENT`          |
| Nilai tetap       | `UPPER_SNAKE_CASE`                               | `RESTORE_STATE`, `FILE_TYPE_PDF`     |
| Fungsi pengecek   | `IS_<NAMA>(value)`                               | `IS_TYPE_FILE_PDF(type)`             |
| Endpoint          | `Srv<Nama>`                                      | `SrvLead`, `SrvStorageLink`          |
| API resource page | `api<Nama>`                                      | `apiLead`, `apiVirtualAccount`       |
| Fungsi API lain   | `<aksi><Nama>`                                   | `listLeadStatus`, `getCompanyOffice` |
| Default payload   | `<nama>Payload` / `<nama>Param` / `<nama>Search` | `loginMainParam`, `testMainSearch`   |

### Tipe

| Jenis                  | Pola                                    | Contoh               |
| ---------------------- | --------------------------------------- | -------------------- |
| Props komponen         | `<Komponen>Props`                       | `TestTableDataProps` |
| Props / tipe sub-fitur | `<Nama>Type`                            | `TestMainSearchType` |
| Response API           | `<Nama>Response` / `<Nama>ResponseType` | `LeadResponseType`   |
| Payload API            | `<Nama>Payload`                         |                      |

`type` dan `interface` sama-sama dipakai. Untuk tipe baru, pakai `type`, kecuali yang perlu di-`extends` (pola yang sudah ada di `component/*/type`).

#### Turunan tipe: `Omit` atau `Pick`

Saat menurunkan tipe dari tipe lain dan mengganti tipe beberapa key (mis. tipe form → tipe payload):

-   Hanya 1–2 key yang diganti: pakai `Omit`, lalu tulis ulang key itu.
-   Lebih dari 2 key yang diganti: pakai `Pick` untuk key yang dipakai apa adanya, lalu tulis ulang key lainnya dengan tipe yang sesuai.

```ts
// Form: radio button memakai string '0' / '1'
export type ExampleForm = {
    exampleId: number | null
    requestDate: string
    dayOfMonth: number | string | null
    isActive: boolean | string
    shouldNotify: boolean | string
    shouldGenerate: boolean | string
}

// 1–2 key diganti → Omit
export type ExampleActivePayload = Omit<ExampleForm, 'isActive'> & {
    isActive: boolean
}

// Lebih dari 2 key diganti → Pick + tulis ulang
export type ExamplePayload = Pick<ExampleForm, 'exampleId' | 'requestDate'> & {
    dayOfMonth: number | null
    isActive: boolean
    shouldNotify: boolean
    shouldGenerate: boolean
}
```

## Import

Semua file di `src/` sudah mengikuti aturan berikut. Kode baru wajib mengikutinya.

### Urutan

Import dikelompokkan dengan urutan di bawah ini. Di dalam satu grup, urutan bebas. Tidak ada baris kosong di antara import, kecuali pemisah blok di entry file (lihat Import style).

1. `react`
2. Library pihak ketiga (`react-router`, `lodash`, `iconsax-react`, `react-dom/client`, `@react-google-maps/api`, ...)
3. Modul project lewat alias `@/...`
4. Import relatif (`./`, `../`). Import dari file tipe (`./type/*.type`, `../type/*.type`) diletakkan **paling akhir** di grup ini
5. `import type ...` (jika ada) paling bawah

```tsx
import { FC, useState } from 'react'
import { isEmpty } from 'lodash'
import { AsyncTypeahead } from 'react-bootstrap-typeahead'
import 'react-bootstrap-typeahead/css/Typeahead.css'
import { useHookContextForm } from '@/context/Form.context'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import SearchResultItem from './component/SearchResultItem'
import { searchDefaultParam } from './param/search.param'
import { SearchEmployeeProps } from './type/dataForm.type'
```

Salah (import relatif sebelum `@/`):

```tsx
import { SearchEmployeeProps } from './type/dataForm.type'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
```

### Import style

-   Import style tanpa binding (`import '<lib>/style.css'`) ikut grup sumbernya dan diletakkan tepat setelah import library-nya.
-   Tema global (`import '@/asset/theme/theme-config.scss'`) di entry file (`App.tsx`, `main.tsx`) diletakkan sebagai import `@/` pertama, supaya tema dimuat sebelum komponen.
-   Pengecualian baris kosong: di `App.tsx`, import tema dipisahkan dari import page/component dengan baris kosong dan komentar penanda `// Style Theme`. Pola yang sama dipakai untuk blok `// Routes`. Pemisah ini hanya untuk entry file; file lain tetap tanpa baris kosong.

    ```tsx
    import { lazy } from 'react'
    import { Navigate, Route, Routes } from 'react-router'

    // Style Theme
    import '@/asset/theme/theme-config.scss'

    import Page404Layout from '@/component/layout/Page404.layout'
    import SuspenseLayout from '@/component/layout/Suspense.layout'

    // Routes
    import AuthRoute from '@/route/Auth.route'
    ```

### Path

-   Pakai alias `@/` untuk semua file di luar modul sendiri:
    ```ts
    import { isSuccess } from '@/helper/base/condition.helper'
    import HoverZoom from '@/component/general/HoverZoom'
    ```
-   Pakai path relatif hanya untuk file di dalam modul yang sama:
    ```ts
    import { testAdvanceSearch, testMainSearch } from './param/test.param'
    import { configStoreWithAPI } from '../_config.store'
    ```
-   Batas modul untuk import relatif:

    | Lokasi file                                                                          | Modul (boleh relatif di dalamnya)                                                    |
    | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
    | `src/page/<fitur>/...`                                                               | `src/page/<fitur>/`                                                                  |
    | `src/component/<kategori>/...`                                                       | `src/component/<kategori>/` (mis. `component/form` → `component/general` wajib `@/`) |
    | `src/common/<kategori>/...`                                                          | `src/common/<kategori>/`                                                             |
    | Folder lain (`service`, `store`, `hook`, `helper`, `config`, `context`, `type`, ...) | Folder top-level itu (mis. `service/api/sales` → `../_config.api` boleh)             |

-   Path import **tanpa ekstensi** (`.ts`, `.tsx`, `.js`, `.jsx`). Ekstensi hanya untuk file non-kode (`.scss`, `.css`, `.svg`, `.png`).

### Lainnya

-   lodash diimpor per fungsi: `import { isEmpty, cloneDeep } from 'lodash'`.
-   Import yang tidak dipakai lagi dihapus (ESLint mematikan `no-unused-vars`, jadi tidak akan diperingatkan).
-   Import yang dikomentari sementara (mis. di `GlobalPrivate.context.tsx`) dibiarkan di posisinya.

## Environment

-   `import.meta.env` **hanya** dibaca di `src/config/env.config.ts`. File lain mengimpor konstantanya:
    ```ts
    import { BASE_API_SALES_MANAGEMENT } from '@/config/env.config'
    ```
-   Pengecualian yang sudah ada: `vite.config.ts` (`VITE_DOMAIN_URL`) dan `helper/base/pathFile.helper.ts` (`VITE_DOMAIN_PATH_FILE`).

## Komponen, Modal, API, dan Store

Ringkasan aturan yang detailnya ada di reference lain. Baca reference terkait (lihat tabel routing di `SKILL.md`) sebelum menulis kode.

-   Gunakan komponen yang ada di `component/` dan `common/` sebelum membuat yang baru. Detail: [catalog.md](catalog.md).
-   Modal/off-canvas dibuka dengan `actionModal` / `actionOffCanvas` (ID dari `src/config/`) dan dirender di dalam `CreatePortalLayout`. Detail: [modal-offcanvas.md](modal-offcanvas.md).
-   API lewat `service/api` (`_shapeObjectMethodCRUD` / `_shapeMethod*`). Cek hasil dengan `isSuccess(resData)`. Toast sukses/gagal POST/PUT sudah otomatis. Detail: [api-state-data-flow.md](api-state-data-flow.md) bagian Service API.
-   Zustand store hanya untuk data referensi (dropdown). State halaman (list utama, form, data terpilih) pakai `useState` + hook. Detail: [api-state-data-flow.md](api-state-data-flow.md) bagian Store Zustand.

## Pola Penulisan

### Komponen

-   Function component (arrow function) bertipe `FC<Props>`. Komponen generik memakai `<T,>` (lihat `ButtonTooltipWithActionLogic`).
-   Komponen atau page tanpa props **tidak** diberi anotasi `FC`: tulis `const ExamplePage = () => { ... }` (import `FC` dihapus jika tidak dipakai lagi). `FC<Props>` hanya untuk komponen yang punya props.
-   Props di-destructure dengan nilai default langsung di parameter, termasuk objek `actions`:
    ```tsx
    const ConfirmRemoveListLogic: FC<ConfirmRemoveListLogicProps> = ({
        id = MDGeneralRemove,
        title = 'Are you sure to remove?',
        classNameMessage = 'text-center',
        icon = defaultIcon,
        configHandle = defaultDataConfig,
    }) => { ... }
    ```
-   Nilai default props cukup literal sederhana (`''`, `false`, `[]`, objek literal seperti `actions = { change: () => {} }`) atau nama konstanta. React Compiler melewati komponen yang default-nya berupa spread (`{ ...defaultConfig }`), gabungan string dengan variabel (`'select-x' + uniqueId`), JSX (`<></>`, `<IconBase ... />`), atau arrow function yang mengembalikan objek. Taruh nilainya di konstanta level modul (`configHandle = defaultDataConfig`, `icon = defaultIcon`), pakai `null` untuk elemen kosong, dan gabungkan id di badan komponen (`const myId = id || 'select-x' + uniqueId`).
-   Jika memanggil callback opsional dari `actions`, pakai `actions.xxx?.()` atau `isFunction(actions.xxx)`. **Jangan** pakai `isEmpty` dari lodash untuk mengecek function (`isEmpty(fn)` selalu `true`).
-   Satu komponen utama di-`export default` di bagian bawah file. File seperti `Button.tsx` atau `TextDefault.tsx` mengekspor beberapa komponen dengan named export.
-   Jangan mendefinisikan komponen di dalam komponen lain (mis. `const IframeLayout = () => ...` di dalam render); pindahkan ke luar dan kirim data lewat props supaya tidak di-mount ulang setiap render.

### Kondisi dan data

-   Pakai lodash untuk cek data: `isEmpty`, `isNull`, `isFunction`, `cloneDeep`.
-   Render kondisional pakai ternary dengan `: null`, bukan `&&`:
    ```tsx
    {isShowPagination(__isLoading, __list, __pagination) ? <Pagination ... /> : null}
    ```
-   Nilai kosong ditampilkan sebagai `'-'`: `value={vm.name || '-'}`.
-   Cek hasil API dengan `isSuccess(resData)` dari `@/helper/base/condition.helper`.
-   Form request di-reset dengan `cloneDeep(<defaultPayload>)` supaya default tidak termutasi.
-   Update state berdasarkan nilai sebelumnya dengan bentuk fungsi (`setList((prev) => ...)`), bukan membaca state dari closure.
-   Gabung class CSS dengan `joinClassNameHelper('a', cond && 'b', { c: isC })`, bukan konkatenasi string.

### useEffect

Terlalu banyak `useEffect` membuat render berantai dan aplikasi terasa berat. Batasi **maksimal 2 `useEffect` per hook atau komponen**. Sebelum menambah effect baru, hitung dulu effect yang sudah ada, lalu coba alternatif berikut sesuai urutan:

1. **Kerjakan di event handler.** Jika perubahan berasal dari aksi user (klik, change), jalankan logikanya langsung di handler, bukan dengan memantau state lewat effect.
2. **Kerjakan di `.then` / callback API.** Jika logika harus jalan setelah data termuat dan hook pengambil data menyediakan promise atau callback, taruh di sana.
3. **Hitung saat render (nilai turunan).** Nilai yang bisa dihitung dari state/props (filter, total, flag) cukup dihitung langsung di body komponen/hook, jangan disimpan ke state lewat effect.
4. **Gabungkan ke effect yang sudah ada dengan guard.** Jika dua effect saling berantai (effect A mengisi state yang memicu effect B), gabungkan menjadi satu effect dan satu handler yang memeriksa kondisinya sendiri.

`useCallback` / `useMemo` bukan alternatif (lihat bagian [TypeScript dan Lint](#typescript-dan-lint)), dan warning `exhaustive-deps` dari effect tetap dibiarkan tanpa `eslint-disable`. Jika tidak ada alternatif yang cocok, konfirmasi dulu ke user sebelum menambah effect ke-3 dan jelaskan kenapa alternatif di atas tidak bisa dipakai.

Contoh pola nomor 4: inisialisasi form dari data awal + ambil list setiap tanggal berubah, cukup satu effect.

```ts
// Tanggal kosong -> isi dari data awal (fetch terjadi di putaran effect berikutnya).
// Tanggal lengkap -> fetch list sesuai tanggal pilihan user (tidak tertimpa data awal).
const _handleGetExample = () => {
    if (isLoadingInitialData) return

    const { fromDate, toDate } = formRequest

    if (!fromDate && !toDate) {
        if (!isEmpty(initialData)) _handleInitialForm()
        return
    }

    if (!fromDate || !toDate) return

    __actionGetData({ ...__search, fromDate, toDate })
}

useEffect(() => {
    _handleGetExample()
}, [
    initialData.fromDate,
    initialData.toDate,
    formRequest.fromDate,
    formRequest.toDate,
])
```

### Styling

-   Pakai utility class Bootstrap 6 dan `gx-core-theme` (`row`, `md:col-6`, `mb-2`, `fs-14`, `fw-500`, `text-neutral-100`, `bg-neutral-500`, ...). Tombol memakai komponen `Btn*`.
-   **Class Bootstrap 5 tidak lagi distyle.** Contoh lama, kode service lain, dan skill `design-system` masih memakainya; ganti sesuai tabel padanan di `docs/theme-bootstrap6.md` §4. Yang paling sering:

    | Bootstrap 5                                 | Bootstrap 6                                                      |
    | ------------------------------------------- | ---------------------------------------------------------------- |
    | `col-md-6`, `d-lg-none`, `mb-md-0` (sufiks) | `md:col-6`, `lg:d-none`, `md:mb-0` (prefix; `xxl` → `2xl`)       |
    | `btn-primary`, `btn-outline-danger`         | `btn-solid theme-primary`, `btn-outline theme-danger`            |
    | `text-primary`, `text-white`                | `fg-primary`, `text-white-full` (atau token GX `text-<warna>`)   |
    | `modal`, `modal-dialog`, `offcanvas`        | komponen `Modal*` / `OffCanvas*` (`<dialog class="dialog">`)     |
    | `dropdown-menu > dropdown-item`             | `menu > menu-item`, `data-bs-toggle="menu"`                      |
    | `form-check-input`, `form-select`           | `FormCheckbox` / `FormRadioButton`, `form-control` di `<select>` |
    | `*.bs.modal`, `*.bs.offcanvas`              | `*.bs.dialog`, `*.bs.drawer`                                     |
    | `var(--bs-<warna>)` (TS dan SCSS)           | `var(--gx-<warna>)`                                              |

    Dicek checker GX18 di `.ts`/`.tsx` (string literal) dan `.scss`/`.css` (`--bs-*`).

-   Style custom baru ditaruh di dalam class wrapper di `asset/theme/theme-config.scss` atau file `asset/theme/custom/_<nama>.custom.scss`.
-   **Jangan menulis inline style** (`style={{ ... }}`, prop `otherStyle`, dll.) jika tidak diminta user. Jika inline style terasa perlu (termasuk untuk nilai dinamis), tanyakan ke user dulu sebelum menuliskannya.
-   Pengecualian yang sudah disetujui: `otherStyle` di `BadgeStatusGeneral` untuk warna dari response API, lewat helper `backgroundColorAndColor<Nama>`. Detail: [composition.md](composition.md) bagian 2d.

### Icon

Pakai `iconsax-react` dengan `variant="Outline"` dan `size="16"` untuk tombol aksi tabel. `react-feather` dan `bootstrap-icons` juga ada di kode lama.

Ikon `iconsax-react` **selalu** dirender lewat `IconBase` (`component/general/IconBase.tsx`), bukan sebagai JSX langsung. `iconsax-react` 0.0.8 memakai `defaultProps` (`variant`, `color`, `size`) yang tidak lagi diterapkan React 19, sehingga ikon tanpa props tidak terlihat. `IconBase` mengisi default yang sama dengan library (`Linear`, `currentColor`, `24`). Dicek checker GX17.

```tsx
import { Trash } from 'iconsax-react'
import IconBase from '@/component/general/IconBase'
;<IconBase icon={Trash} variant="Bold" size="16" />
```

### Komentar

-   Komentar penanda section: `// Lead Start` / `// Lead End`, `{/* Preview Full Screen */}`.
-   Kode yang dinonaktifkan sementara dikomentari, bukan dihapus (mis. route yang belum dipakai).
-   Komentar boleh berbahasa Indonesia atau Inggris.

## Catatan Penamaan

Jika mengganti nama file, variabel, fungsi, atau prop (termasuk memperbaiki typo), ubah semua pemakaiannya sekaligus. Perubahan sebagian akan merusak import.

### Sudah diperbaiki di boilerplate

Project lain yang dibuat dari versi lama boilerplate (mis. customer) mungkin masih memakai nama lama (typo file, prop, fungsi, class). Saat menyalin kode dari sana, cek dan sesuaikan dengan daftar di [docs/legacy-names.md](../../../../docs/legacy-names.md).

### Nama yang dipertahankan (jangan diubah)

-   `VoiceCricle`: nama ikon asli dari `iconsax-react` (dipakai di `Main.menu.tsx`)
-   `checkBoxs`: prop `FormRadioButtonMulti`, sengaja dipertahankan supaya sama dengan project lain

## TypeScript dan Lint

-   `strict: false`; `any` masih banyak dipakai. Untuk kode baru, definisikan tipe Props, Response, dan Payload di folder `type/`.
-   ESLint 10 dengan flat config `eslint.config.js` (`@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks` 7, `eslint-plugin-react-refresh`). Hanya file `.ts`/`.tsx` yang diberi aturan.
-   ESLint mematikan `no-unused-vars`, `@typescript-eslint/no-unused-vars`, `no-non-null-assertion`, dan `ban-ts-comment`. `@typescript-eslint/no-explicit-any` aktif sebagai error.
-   `@typescript-eslint/no-unused-expressions` mengizinkan `cond && fn()` dan `cond ? fnA() : fnB()` sebagai statement. Ternary dengan cabang `null` (`cond ? fn() : null`) di luar JSX ditulis sebagai `if (cond) { fn() }`. Ternary `: null` tetap dipakai untuk render kondisional di JSX.
-   **React Compiler aktif** (`babel-plugin-react-compiler` lewat `@rolldown/plugin-babel` di `vite.config.ts`). Komponen dan hook dimemoisasi otomatis, kecuali yang melanggar _Rules of React_ atau memakai sintaks yang belum didukung compiler; komponen seperti itu tetap jalan, hanya tidak dioptimasi.
-   Preset `react-hooks` 7 aktif, termasuk aturan React Compiler (`static-components`, `refs`, `purity`, `immutability`) sebagai error. Kode baru tidak boleh menambah temuan aturan ini. `set-state-in-effect` dimatikan, karena hook data project memang fetch saat mount dan input menyalin props ke state lewat `useEffect`. Yang sering muncul:
    -   `refs`: jangan membaca `ref.current` atau mengoper objek berisi ref saat render. Untuk gambar fallback, ubah `event.currentTarget.src` di `onError`.
    -   `purity`: jangan memanggil `Math.random()` / `Date.now()` saat render; untuk id pakai `useId()`.
    -   Sintaks yang belum didukung compiler: `i++` / `found++` pada variabel yang ditangkap callback (pakai `some`/`filter`, atau konstanta per iterasi loop), `try { ... } finally { ... }` (tulis isi `finally` setelah blok `try/catch` jika `catch` tidak melempar ulang), dan ekspresi `||`, `?.`, atau ternary di dalam `try` (pindahkan ke helper level modul).
-   Dependency array `useEffect` sering dikosongkan (`[]`) untuk efek sekali jalan.
-   **Jangan menambahkan** `// eslint-disable-next-line react-hooks/exhaustive-deps` (atau komentar `eslint-disable` lain) untuk menghilangkan warning `useEffect`. Warning `exhaustive-deps` dibiarkan dan tidak dihitung sebagai masalah lint baru.
-   **Jangan memakai** `useCallback`, `useMemo`, atau `memo` di kode baru maupun kode yang diedit. Optimasi re-render ditangani React Compiler. Pemakaian lama (mis. `component/form/FormUploadFile.tsx`) dibiarkan sampai file itu disentuh.
-   Loop render (`Maximum update depth exceeded`) dicegah dengan data yang stabil dari sumbernya, bukan dengan memoization:
    -   Store mengembalikan array yang tersimpan di state zustand apa adanya. Jangan `filter`/`map` di dalam hook store untuk pemanggil `isFormatList: false`; filter yang didukung backend dikirim ke API (lihat [api-state-data-flow.md](api-state-data-flow.md) bagian "Store dengan filter dari backend").
    -   Fallback list kosong memakai konstanta di level modul, bukan `|| []` di dalam render (`|| []` membuat array baru setiap render).
    -   Dependency `useEffect` memakai nilai yang stabil (`[dataValue, __list]`), bukan fungsi yang dibuat saat render (`_configList`).
-   Lint seluruh project belum bersih. Pastikan file yang diubah tidak menambah masalah baru.

## Git

-   Branch: `feature/<nama>`.
-   Commit message mengikuti Conventional Commits, dengan scope nama fitur jika ada:
    ```
    feat(auth): add login page for development
    fix(store): keep multi list result per key
    docs: add ai documentation
    chore: update dependencies
    ```
-   Jangan commit atau push kecuali diminta.
