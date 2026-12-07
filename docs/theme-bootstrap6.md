# Theme: GX Core Theme di Bootstrap 6

Acuan tampilan boilerplate setelah upgrade ke **Bootstrap 6.0.0-alpha.2**. Paket npm `gx-core-theme` (Bootstrap 5) belum punya versi Bootstrap 6, jadi theme-nya **disimpan sementara di project** (`src/asset/theme/`). Port mengikuti contoh `gxmvp-meeting-transcriber` (dari gx-core-theme 1.2.7), lalu dilengkapi dari gx-core-theme **1.2.8** untuk class yang dipakai boilerplate.

-   Kode theme: `src/asset/theme/`
-   Halaman pengecekan visual: `/example/theme-preview` (lihat [bagian 8](#8-theme-preview))
-   Setiap perubahan token atau komponen di `asset/theme/` wajib memperbarui dokumen ini.
-   Jika `gx-core-theme` sudah merilis versi Bootstrap 6, folder `theme.scss`, `config.support.scss`, dan `base/` diganti paket npm; `custom/` dan `plugin/` tetap di project.

## 1. Struktur Folder

```
src/asset/theme/
├── theme-config.scss      # Entry (diimpor sekali di main.tsx): theme + plugin + custom
├── theme.scss             # GX Core Theme: Bootstrap 6 + token + base
├── config.support.scss    # Style pendukung (thumbnail-wrapper, google maps, tree select, ...)
├── base/                  # Port gx-core-theme (generik, dipakai semua service)
│   ├── _layer.scss            # Urutan cascade layer (dimuat sebelum Bootstrap)
│   ├── _variable.scss         # Token & konfigurasi (tanpa output CSS)
│   ├── _root.scss             # Render token menjadi CSS variable --gx-*
│   ├── _utilities-custom.scss # Utility GX (warna, fs-*, fw-*, b-rad-*, ...)
│   ├── _index.base.scss       # Daftar style dasar
│   ├── _vendor.scss           # Override GX untuk library pihak ketiga
│   └── _<komponen>.scss       # typography, form, sidebar, dialog, drawer, partial, auth, ...
├── plugin/
│   └── _vendor.plugin.scss    # CSS library pihak ketiga, di layer `components`
└── custom/                # Style khusus aplikasi, di layer `custom`
    ├── _app.custom.scss            # Entry custom: kumpulan style aplikasi
    ├── _color-status.custom.scss   # .status-<warna>-<n>, .color-status-*, .bg-status-*
    ├── _config-svg.custom.scss     # SVG mengikuti currentColor
    ├── _tree-select.custom.scss    # Override CSS variable TreeSelect antd
    └── _datepicker-dev.custom.scss # Token `--datepicker-*` Bootstrap Datepicker + `.input-daterange`
```

Aturan penempatan:

-   Style generik yang berguna untuk service GX lain ditulis di `base/` dan dicatat di [Status Port](#6-status-port).
-   Style khusus aplikasi ditulis di `custom/_<nama>.custom.scss` lalu di-`@include` dari `custom/_app.custom.scss`.
-   CSS library pihak ketiga dimuat di `plugin/_vendor.plugin.scss`, **bukan** di-import dari file `.ts/.tsx`.
-   Semua file SCSS memakai Sass modules (`@use` / `@forward`). Jangan memakai `@import`.

## 2. Cara Kerja dengan Bootstrap 6

### 2.1 Cascade layer

Urutan layer dideklarasikan di `base/_layer.scss`, dimuat sebelum Bootstrap: urutan Bootstrap 6 ditambah layer `antd`.

```
colors, config, root, reboot, layout, content, forms, components, antd, custom, helpers, utilities
```

| Isi                                 | Layer        | Alasan                                               |
| ----------------------------------- | ------------ | ---------------------------------------------------- |
| Token `--gx-*` (`_root.scss`)       | `root`       | Sejajar dengan token Bootstrap                       |
| CSS library (`_vendor.plugin.scss`) | `components` | Bisa ditimpa style GX dan utility                    |
| Style antd (CSS-in-JS)              | `antd`       | `<StyleProvider layer>` di `main.tsx`                |
| Style GX (`base/*`, `custom/*`)     | `custom`     | Menimpa komponen Bootstrap, tetap kalah dari utility |
| Utility GX (`_utilities-custom`)    | `utilities`  | Sejajar dengan utility Bootstrap                     |

CSS tanpa layer selalu menang atas semua layer. Karena itu **jangan menulis style tanpa layer**, dan jangan meng-import CSS library dari file TS (CSS-nya akan berada di luar layer dan menimpa style GX).

Library CSS-in-JS menyuntikkan style saat runtime:

-   antd: dimasukkan ke layer `antd` lewat `StyleProvider layer` (`@ant-design/cssinjs`) di `main.tsx`, jadi override di `base/_vendor.scss` menang.
-   react-select (emotion): style-nya di luar layer dan tidak bisa ditimpa SCSS. Warna diatur lewat prop `styles` di `component/form/SelectOption.tsx` dengan token `--gx-*`, sehingga ikut dark mode.

### 2.2 Konfigurasi Bootstrap

Di `theme.scss`, Bootstrap dikonfigurasi lewat `@use 'bootstrap/scss/bootstrap' with (...)`:

-   Gradient dan shadow bawaan Bootstrap 6 dimatikan karena gaya GX datar.
-   `$theme-colors` digabung Bootstrap secara **dangkal**, jadi setiap warna wajib mengisi semua key: `base`, `fg`, `fg-emphasis`, `bg`, `bg-subtle`, `bg-muted`, `border`, `focus-ring`, `contrast`.

### 2.3 Dark mode dan wrapper

-   Mode diatur lewat atribut `data-bs-theme="light|dark"` di `<html>`. Semua token GX berpindah otomatis lewat `light-dark()`.
-   Nilai dark ditulis sebagai pasangan `(light, dark)` di `$gx-palette` / `$gx-tokens` (`base/_variable.scss`).
-   `_dark-mode.scss` hanya untuk override yang bukan warna token (filter, border tambahan, logo).
-   Varian standalone (`master`): `$theme-main-wrapper: null`, style dirender di root. Varian `mfe` mengisi wrapper (`'customer'`, sama dengan `VITE_STYLE_THEME_MODE`) di `theme-config.scss` agar style GX dan `custom/` tidak bocor ke host. Class itu dipasang di `<html>` oleh `helper/base/actionSettingLayout.helper.ts`. CSS Bootstrap sendiri tidak dibungkus.
-   Wrapper dan `data-bs-theme` ada di elemen yang **sama** (`<html class="customer" data-bs-theme="dark">`), jadi aturan dark mode tidak boleh ditulis sebagai turunan wrapper (`.customer [data-bs-theme='dark'] .x` tidak pernah cocok). Aturannya:
    -   Override dark di `base/` ditulis di `base/_dark-mode.scss`, di bawah `#{$theme-dark-selector}`. File ini dimuat di luar wrapper (`theme.scss`); selector-nya `[data-bs-theme='dark']` atau `.customer[data-bs-theme='dark']` jika wrapper diisi.
    -   Mixin di `custom/` dibungkus `gx.theme-wrapper`; aturan dark di dalamnya memakai `@include gx.dark-mode { ... }` (`base/_variable.scss`).
    -   Jangan menulis `[data-bs-theme='dark'] .x` langsung di file `base/` atau `custom/`.
-   Tanpa atribut `data-bs-theme`, Bootstrap 6 mengikuti setelan OS (`color-scheme: light dark`). GX memaksa terang (`:root:not([data-bs-theme])` di `_dark-mode.scss`, sengaja di luar layer karena aturan Bootstrap-nya juga di luar layer), jadi halaman login tetap terang seperti dulu.
-   Logo sidebar: `.logo-container.logo-light-mode` / `.logo-dark-mode`.
-   Atribut lama `data-bs-theme-<service>` tidak dipakai lagi. `VITE_STYLE_THEME_MODE` tetap dipakai sebagai namespace localStorage dan prefix antd.

### 2.4 Sintaks class responsive

Bootstrap 6 memakai **prefix breakpoint**, bukan sufiks. Breakpoint: `sm` 576px, `md` 768px, `lg` 1024px, `xl` 1280px, `2xl` 1536px (`lg` dan `xl` berbeda dari Bootstrap 5).

| Bootstrap 5          | Bootstrap 6          |
| -------------------- | -------------------- |
| `col-md-6`           | `md:col-6`           |
| `d-none d-sm-inline` | `d-none sm:d-inline` |
| `mb-md-0`            | `md:mb-0`            |
| `float-md-end`       | `md:float-end`       |

Class tanpa breakpoint (`col-6`, `d-flex`, `mb-3`) tetap sama.

## 3. Token

### 3.1 Warna (palet GX)

Setiap key di `$gx-palette` menghasilkan CSS variable `--gx-<key>` dan utility `.text-<key>`, `.bg-<key>`, `.border-<key>`.

| Grup    | Key                                                               |
| ------- | ----------------------------------------------------------------- |
| Brand   | `primary-brand`, `secondary-brand`                                |
| Neutral | `neutral-100` … `neutral-700` (100 = teks utama)                  |
| Gray    | `gray-100` … `gray-900`                                           |
| Tint    | `tint-100` … `tint-600`                                           |
| Blue    | `blue-100` … `blue-600`                                           |
| Status  | `success-*`, `danger-*`, `warning-*`, `info-*` (100 … 300)        |
| Mode    | `white-mood-theme`, `base-border-mood-theme`                      |
| Tetap   | `white-100` (ikut mode), `white-full` (selalu putih), `black-100` |

Token pendukung (tanpa utility): `--gx-body-bg`, `--gx-body-color`, `--gx-input-border-color`, `--gx-tbl-border-th-color`, `--gx-tbl-bg-hover`, `--gx-tab-border-color`, `--gx-custom-modal`, `--gx-custom-modal-bg-btn`, `--gx-navbar-shadow`, `--gx-dropdown-shadow`, `--gx-time-transition`, `--gx-sidebar-width(-small)`, `--gx-navbar-height`.

### 3.2 Prefix `--bs-*` → `--gx-*`

Bootstrap 6 sudah memakai nama seperti `--gray-100` dengan skala berbeda, jadi palet GX memakai prefix `--gx-`. Semua `var(--bs-<warna>)` di SCSS **dan** TS (mis. `styles` react-select) diganti `var(--gx-<warna>)`.

| Lama                  | Baru                                                     |
| --------------------- | -------------------------------------------------------- |
| `var(--bs-<key>)`     | `var(--gx-<key>)`                                        |
| `var(--bs-primary)`   | `var(--gx-primary-brand)`                                |
| `var(--bs-white)`     | `var(--gx-white-100)`                                    |
| `var(--bs-black)`     | `var(--gx-black-100)`                                    |
| `var(--bs-body)`      | `var(--gx-body-bg)`                                      |
| `var(--bs-<key>-rgb)` | `var(--gx-<key>)` (pakai `color-mix()` bila butuh alpha) |

Variabel komponen Bootstrap 6 juga **tanpa prefix** (`--spinner-width`, `--btn-bg`, `--menu-min-width`), jadi override `--bs-spinner-width` dan sejenisnya tidak berpengaruh. Satu-satunya `--bs-*` yang masih ada adalah `--bs-menu-*`, diset JS Bootstrap untuk posisi menu. Checker GX18 menandai `--bs-*` lain di kode dan stylesheet.

### 3.3 Warna tema Bootstrap (`.theme-<warna>`)

Dipakai button, badge, alert, dan komponen Bootstrap 6 lain: `primary` (`primary-brand`, teks hitam), `secondary` (`neutral-500`), `success`, `danger`, `warning`, `info`, `blue`.

### 3.4 Tipografi

Font **Inter** (Google Fonts, dimuat di `index.html`). Body 14px/20px. Utility: `fs-10` … `fs-32`, `fw-100` … `fw-900`, `.text-ellipsis`, `.text-line-first`, `.text-underline`, `.normal`, `.btn-small`.

## 4. Padanan Class Bootstrap 5 → 6

Dipakai saat migrasi markup (Tahap 6.5) dan oleh project turunan (langkah lengkapnya di [migrate-stack-upgrade.md](../.claude/skills/sync-boilerplate/references/migrate-stack-upgrade.md)). Class di kolom kiri **tidak lagi distyle** Bootstrap 6. Sebagian besar dideteksi checker GX18 (`npm run check:standard`), termasuk `var(--bs-*)` di SCSS.

| Bootstrap 5 / gx-core-theme lama                                       | Bootstrap 6                                                                    |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `col-md-6`, `d-md-flex`, `mb-lg-0` (infix breakpoint)                  | `md:col-6`, `md:d-flex`, `lg:mb-0` (prefix breakpoint, lihat 2.4)              |
| `.row` dengan `pe-0` / `ps-0` / `px-0` di kolom untuk merapatkan kolom | `.row gx-0` (gutter Bootstrap 6 berupa `gap` di `.row`, bukan padding kolom)   |
| `btn-primary`, `btn-primary-brand`                                     | `btn-solid theme-primary`                                                      |
| `btn-outline-primary`                                                  | `btn-outline theme-primary`                                                    |
| `btn-danger`, `btn-outline-danger`                                     | `btn-solid theme-danger`, `btn-outline theme-danger`                           |
| `btn-neutral-300`, `btn-neutral-500`                                   | `btn-solid theme-secondary`                                                    |
| `btn-outline-neutral-300`                                              | `btn-outline theme-secondary`                                                  |
| `btn-blue-300`                                                         | `btn-solid theme-blue`                                                         |
| `btn-gray-400`, `btn-gray-700` (warna latar saja)                      | `bg-gray-400`, `bg-gray-700`                                                   |
| Tombol hapus/void bulat (`Btn*Circle`)                                 | `btn-subtle theme-danger`                                                      |
| `text-primary`, `text-danger`, `text-reset`                            | `fg-primary`, `fg-danger`, `fg-reset`                                          |
| `text-white`, `text-black`                                             | `text-white-full`, `text-black-100` (token GX, tetap putih/hitam di dark mode) |
| `text-bg-neutral-500`                                                  | `bg-neutral-500 text-neutral-100`                                              |
| `.modal > .modal-dialog > .modal-content`                              | `<dialog class="dialog">` + `.dialog-header/-body/-footer`                     |
| `modal-dialog-centered`, `modal-dialog-scrollable`                     | default dialog, `.dialog-scrollable`                                           |
| `modal-content.bg-transparent` (preview gambar/file)                   | `.dialog-transparent` (GX, `base/_dialog.scss`)                                |
| `modal-lg`, `modal-xl`, `zIndex` modal                                 | prop `width` (`--dialog-width`); `<dialog>` selalu di top layer                |
| `.offcanvas`, `offcanvas-start/end`                                    | `<dialog class="drawer">`, `drawer-start/end`, `--drawer-width`                |
| `.dropdown-menu > .dropdown-item`                                      | `.menu > .menu-item` (`data-bs-toggle="menu"`, `data-bs-placement`)            |
| `form-check-input` checkbox / radio / switch                           | `<input class="check">`, `.radio`, `.switch`; bulat: `check checkbox-circle`   |
| `form-select`                                                          | `form-control` di `<select>`                                                   |
| `spinner-border-sm`                                                    | `spinner-border spinner-sm`                                                    |
| `card-title`                                                           | heading biasa (`h5`, `.title`)                                                 |
| `accordion-collapse`, `collapse` (sidebar sub-menu)                    | `collapse` + `show` (`data-bs-toggle="collapse"` tetap)                        |
| `clearfix`                                                             | `d-flow-root` atau flex                                                        |
| `data-bs-toggle="modal"`, `"offcanvas"`, `"dropdown"`                  | `data-bs-toggle="dialog"`, `"drawer"`, `"menu"`                                |
| `data-bs-dismiss="modal"`, `"offcanvas"`                               | `data-bs-dismiss="dialog"`, `"drawer"`                                         |
| Event `*.bs.modal`, `*.bs.offcanvas`, `*.bs.dropdown`                  | `*.bs.dialog`, `*.bs.drawer`, `*.bs.menu`                                      |

Library yang masih merender markup Bootstrap 5 diberi style GX sendiri, bukan lapisan kompatibilitas: `react-bootstrap-typeahead` (`.rbt-menu.dropdown-menu > .dropdown-item`, di `base/_partial.scss`).

## 5. CSS Library Pihak Ketiga

Dimuat di `plugin/_vendor.plugin.scss` dalam `@layer components`:

| Library                   | CSS                                                                                    |
| ------------------------- | -------------------------------------------------------------------------------------- |
| bootstrap-icons           | `bootstrap-icons/font/bootstrap-icons.scss` (path font lewat alias `~bootstrap-icons`) |
| quill                     | `quill/dist/quill.snow`                                                                |
| flatpickr                 | `flatpickr/dist/flatpickr.min`                                                         |
| leaflet                   | `leaflet/dist/leaflet`                                                                 |
| react-bootstrap-typeahead | `react-bootstrap-typeahead/css/Typeahead`                                              |
| react-phone-input-2       | `react-phone-input-2/lib/bootstrap`                                                    |
| react-nestable            | `react-nestable/dist/styles/index`                                                     |

Library baru yang membawa CSS ditambahkan ke daftar ini, lalu dicatat di tabel. Override GX untuk library (warna, markup Bootstrap 5 yang dirender library) ditulis di `base/_vendor.scss`, override dark mode-nya di `base/_dark-mode.scss` (lihat 2.3):

| Library                   | Override                                                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| react-bootstrap-typeahead | Menu `.rbt-menu.dropdown-menu` (di `_partial.scss`), header/divider, tombol hapus, loader `spinner-border-sm`  |
| antd TreeSelect           | Dropdown, selector (dark mode di `_dark-mode.scss`). Variabel CSS antd di `custom/_tree-select.custom.scss`    |
| react-phone-input-2       | Input dan daftar negara                                                                                        |
| flatpickr                 | `flatpickr-wrapper`, garis waktu (dark mode kalender di `_dark-mode.scss`)                                     |
| quill                     | Ikon toolbar, picker, tooltip di dark mode (di `_dark-mode.scss`; bingkai editor di `custom/_app.custom.scss`) |
| react-select              | Tidak di SCSS: prop `styles` di `SelectOption.tsx`                                                             |

Contoh semua library ini ada di theme preview (`/example/theme-preview`, kartu "Library pihak ketiga"), kecuali typeahead yang butuh API (contohnya pencarian di navbar).

### 5.1 Paket CommonJS dan React 19

-   Vite 8 memakai interop CommonJS yang sama dengan Node. `import X from 'paket'` pada paket CJS hasil kompilasi ESM (`__esModule` + `exports.default`) menghasilkan `{ default: X }`, sehingga render gagal (React #130). Ambil komponennya dengan `cjsDefaultHelper` (`helper/base/cjsDefault.helper.ts`); saat ini dipakai untuk `react-phone-input-2` dan `react-nestable`.
-   `react-nestable` mendaftarkan React 18 sebagai `dependencies` (bukan peer), sehingga npm memasang salinan React kedua di `node_modules/react-nestable/node_modules` (React #525, "A React Element from an older version of React was rendered"). Dua lapis pengaman:
    -   `resolve.dedupe: ['react', 'react-dom']` di `vite.config.ts`: Vite selalu memakai React dari root project, di dev (pre-bundle `.vite/deps`) maupun build, walaupun salinan lain masih terpasang. Ini yang membuat tidak ada langkah manual di mesin mana pun. Perubahan `resolve` ikut hash cache Vite, jadi cache dev dibangun ulang otomatis saat dev server di-restart.
    -   `overrides` di `package.json`: menjaga `node_modules` hasil install baru tetap satu salinan React.
-   Jika muncul React #525 di dev setelah mengubah dependency, restart dev server (cache `.vite/deps` dibuat saat server start). Tidak perlu menghapus `node_modules`.

### 5.2 Alternatif `react-nestable`

`react-nestable` 3.0.2 (rilis terakhir Desember 2023) masih menargetkan React 18 dan tidak lagi dirawat. Untuk sekarang tetap dipakai (contoh di `/example/nestable`) dengan pengaman di atas. Jika perlu diganti, kandidat berikut sudah mendukung React 19 lewat `peerDependencies` (data npm per Desember 2026):

| Library                             | Versi | Unduhan/minggu | React (peer) | Catatan                                                                                                                                   |
| ----------------------------------- | ----- | -------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `@minoru/react-dnd-treeview`        | 3.5.4 | ±146 rb        | 18.x, 19.x   | Paling mirip: tree bertingkat drag & drop dengan render item bebas (cocok untuk baris + tombol Edit/Delete). Butuh `react-dnd` 15/16      |
| `react-arborist`                    | 5.1.0 | ±788 rb        | ≥ 18         | Komponen tree lengkap (virtualized, rename, select, keyboard). Butuh `@dnd-kit/core`. Tampilan lebih "file explorer", perlu styling ulang |
| `@nosferatu500/react-sortable-tree` | 7.1.0 | ±45 rb         | ^19.2        | Fork `react-sortable-tree` yang dirawat; API mirip, TypeScript. Butuh fork `react-dnd` miliknya sendiri                                   |
| `he-tree-react`                     | 1.3.1 | ±1,6 rb        | 18, 19       | Ringan, HTML5 drag & drop, data flat atau nested. Komunitas kecil                                                                         |
| `@dnd-kit/react`                    | 0.5.3 | ±3,4 jt        | 18, 19       | Toolkit drag & drop umum (bukan komponen tree); nesting dibangun sendiri. Masih versi 0.x                                                 |
| `@atlaskit/pragmatic-drag-and-drop` | 4.0.0 | ±3,8 jt        | tidak ada    | Toolkit dari Atlassian (framework-agnostic), ada contoh tree. Paling fleksibel, paling banyak kode sendiri                                |

Rekomendasi bila mengganti: `@minoru/react-dnd-treeview` (paling dekat dengan pola `react-nestable`: data nested, render item sendiri, drag untuk mengubah urutan dan induk). Pilih `react-arborist` jika butuh tree besar (virtualisasi) atau fitur explorer. Hindari `react-sortable-tree` asli (peer React 16).

Langkah mengganti: ubah `ExampleNestable.page.tsx`, hapus `react-nestable` dari `package.json`, blok `overrides`-nya, entri CSS di `plugin/_vendor.plugin.scss`, `base/_nestable.scss`, dan pemakaian `cjsDefaultHelper` di halaman tersebut.

## 6. Status Port

Dari gx-core-theme **1.2.8**. Kolom "Sumber" menunjukkan asal port: contoh (`gxmvp-meeting-transcriber`, dari 1.2.7) atau Tahap 6.3 (kelas yang dipakai boilerplate).

| File asal                                                                 | Status            | Sumber       | Catatan                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------------------- | ----------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `theme.scss`                                                              | Sudah             | contoh       | Ditulis ulang untuk Sass modules + Bootstrap 6                                                                                                                                                                                                                                 |
| `config.support.scss`                                                     | Sudah             | contoh + 6.3 | 6.3: `text-underline`, `custom-tree-select`, `custom-google-maps`, `round-input`, `wp-input-group-append`                                                                                                                                                                      |
| `base/_variable.scss`                                                     | Sudah             | contoh       | Ditambah `white-full`                                                                                                                                                                                                                                                          |
| `base/_dark-mode.scss`                                                    | Sudah             | contoh       | Warna pindah ke `light-dark()`                                                                                                                                                                                                                                                 |
| `base/_utilities-custom.scss`, `_flex-custom.scss`                        | Sudah             | contoh       | Digabung                                                                                                                                                                                                                                                                       |
| `base/_typography.scss`                                                   | Sudah             | contoh + 6.3 | 6.3: `btn-small`, `normal`                                                                                                                                                                                                                                                     |
| `base/_button.scss`                                                       | Sudah             | contoh + 6.3 | 6.3: `wp-btn-filter`                                                                                                                                                                                                                                                           |
| `base/_form.scss`                                                         | Sebagian          | contoh + 6.3 | 6.3: `input-datepicker-ref`, `focus-required`. 6.6: `react-tel-input` (di `_vendor.scss`). Belum: radio GX, avatar input                                                                                                                                                       |
| `base/_container.scss`, `_navbar.scss`, `_table.scss`, `_pagination.scss` | Sudah             | contoh + 6.3 | 6.3: `tbl-spinner-load`                                                                                                                                                                                                                                                        |
| `base/_sidebar.scss`                                                      | Sudah             | contoh + 6.5 | 6.5: sub-menu collapse (`.sub-menu`, `.menu-arrow`, `.menu-bullet`), disembunyikan saat sidebar kecil                                                                                                                                                                          |
| `base/_modal.scss`                                                        | Sudah → `_dialog` | contoh       | `.modal.slide-up` tidak dibawa                                                                                                                                                                                                                                                 |
| `base/_offcanvas.scss`                                                    | Sudah → `_drawer` | contoh       |                                                                                                                                                                                                                                                                                |
| `base/_partial.scss`                                                      | Sebagian          | contoh + 6.3 | 6.7: `.nav-tabs` dasar (`a` relative), `.tab-content`, padding `.tab-pane`. 6.3: nav tabs simple, `long-tab`, avatar, dropdown khusus, `box-preview-file`, `wrap-img-document`, hover, `icon-btn`, z-index, ukuran. Belum: card khusus (`card-currency`, …) yang tidak dipakai |
| `base/_notifyMessage.scss`                                                | Sudah             | contoh + 6.3 | 6.3: `pgn-bar`, `pgn-circle`, `pgn-flip`                                                                                                                                                                                                                                       |
| `base/_responsive-custom.scss`                                            | Sebagian          | contoh       | Class domain lama tidak dibawa                                                                                                                                                                                                                                                 |
| `base/_sidebar-second.scss`                                               | Sudah             | 6.3          |                                                                                                                                                                                                                                                                                |
| `base/_auth.scss`                                                         | Sudah             | 6.3          | Dulu di-import dari `Login.page.tsx`                                                                                                                                                                                                                                           |
| `base/_rc-image.scss`                                                     | Sudah             | 6.3          |                                                                                                                                                                                                                                                                                |
| `base/_nestable.scss`                                                     | Sudah             | 6.3          | Ikon drag dipindah dari `theme-config.scss`                                                                                                                                                                                                                                    |
| `base/_splace-loading-screen.scss`                                        | Sudah             | 6.3          |                                                                                                                                                                                                                                                                                |
| `base/_pace.scss`                                                         | Belum             |              | Pace dimuat dari CDN di `index.html`                                                                                                                                                                                                                                           |
| `base/_datepicker-dev.scss`, `plugin/_datepicker.plugin.scss`             | Diganti           | Datepicker   | Kalender memakai Bootstrap 6 Datepicker (CSS ikut Bootstrap). Warna GX lewat token `--datepicker-*` di `custom/_datepicker-dev.custom.scss`                                                                                                                                    |

Saat memport file berstatus Belum/Sebagian: tulis di `base/`, bungkus `@layer custom`, ganti `var(--bs-*)` menjadi `var(--gx-*)`, ganti `media-breakpoint-*` dengan media query breakpoint Bootstrap 6, lalu perbarui tabel ini.

## 7. Keputusan yang Berbeda dari gx-core-theme Lama

1.  **Tanpa lapisan kompatibilitas Bootstrap 5.** Class BS5 di kolom kiri [bagian 4](#4-padanan-class-bootstrap-5--6) tidak diberi style pengganti; markup dimigrasi.
2.  **Prefix variabel** `--bs-<warna>` menjadi `--gx-<warna>`.
3.  **Atribut dark mode** `data-bs-theme-<service>` menjadi `data-bs-theme` bawaan Bootstrap 6.
4.  **CSS library** dimuat di `plugin/_vendor.plugin.scss`, tidak lagi di-import dari komponen.
5.  **Warna link** memakai `blue-300` (hover `blue-200`), mengikuti contoh. Perlu dikonfirmasi tim desain.

## 8. Theme Preview

Halaman `/example/theme-preview` (`src/page/example/themePreview/`) dipakai untuk mengecek tampilan setelah mengubah `asset/theme/`, komponen di `component/`, atau versi Bootstrap. Halaman ini butuh login (route privat). Cek dalam mode terang dan gelap (tombol tema di navbar).

| Kartu                                 | Isi                                                                                                                                                                                                   |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Helper JS Bootstrap 6                 | Menu (`data-bs-toggle="menu"`), `actionTooltip`, `notifyToastHelper`, `notifySuccess` / `notifyError`                                                                                                 |
| Warna (`--gx-*`)                      | Palet GX dan warna status                                                                                                                                                                             |
| Tipografi, Button, Badge, Form, Tabel | Class Bootstrap 6 + GX (`btn-<varian> theme-<warna>`, badge, alert, input, tabel, pagination)                                                                                                         |
| Komponen GX (`component/`)            | `Btn*`, `BtnCircle*`, `DropdownBtnPrimary`, `ModalMiddle`, `ModalConfirm`, `OffCanvasGeneral` (lewat `actionModal` / `actionOffCanvas`), `FormCheckbox`, `FormRadioButton`, `CardNavTab`, `Accordion` |
| Library pihak ketiga                  | react-select, antd TreeSelect, react-phone-input-2, flatpickr, quill (lihat bagian 5)                                                                                                                 |

Yang perlu diklik manual: menu dan dropdown, tooltip, toast, ketiga dialog/drawer (tutup lewat tombol, Escape, dan backdrop), tab, accordion, serta popup library (dropdown select, TreeSelect, daftar negara, panel waktu). Komponen baru di `component/` yang punya tampilan khusus ditambahkan ke kartu Komponen GX.

Temuan saat verifikasi 6.7 (sudah diperbaiki):

-   Garis aktif tab melebar selebar kartu: blok `.nav-tabs` dan `.tab-pane` gx-core-theme belum diport (`_partial.scss`).
-   Header toast menyempit: `.toast` Bootstrap 6 berupa flex kolom, class `align-items-center` dihapus dari `notifyToastHelper`.
-   `FormInputTimePicker` menampilkan dua input setelah render ulang: React 19 menulis ulang atribut `type` setiap render, sehingga input asli yang disembunyikan flatpickr (`altInput`) muncul lagi. Input asli kini ditulis `type="hidden"`.
