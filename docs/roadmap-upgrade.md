# Roadmap Upgrade Boilerplate

Catatan kerja pemindahan boilerplate dari `arbimauday/boilerplate-vite-ts` ke repo ini, beserta upgrade stack. Dokumen ini untuk pengelola boilerplate; project turunan memakai [migrate-stack-upgrade.md](../.claude/skills/sync-boilerplate/references/migrate-stack-upgrade.md).

## Keputusan

| Hal          | Keputusan                                                                                                                                                      |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repo         | Sementara `https://github.com/RioBoy/vite-frontend-ts.git`, sampai repo di organisasi `globalxtreme` tersedia                                                  |
| Branch       | `master` = React standalone (jalur utama), `mfe` = varian micro-frontend                                                                                       |
| Alur merge   | Satu arah `master` → `mfe`. Perubahan khusus MFE hanya di `mfe`                                                                                                |
| Branch kerja | `task/<scope>`, di-merge ke `master` dengan `--no-ff`                                                                                                          |
| History      | Mulai bersih dari snapshot `boilerplate-vite-ts@ae20e54`. Branch lama tidak dibawa                                                                             |
| Nama         | `vite-frontend-ts` (package, penanda inisialisasi, folder)                                                                                                     |
| Route        | Standalone `VITE_ROUTE_APP` kosong; `mfe` memakai prefix service                                                                                               |
| Federation   | `@module-federation/vite` (hanya di `mfe`)                                                                                                                     |
| Upgrade      | React 19, `react-router` v7, Vite 8, Bootstrap 6. `mfe` ikut upgrade; host ikut upgrade                                                                        |
| Theme        | `gx-core-theme` diport ke `src/asset/theme/` untuk Bootstrap 6 sampai `gx-core-theme` rilis versi Bootstrap 6. Contoh: project `gxmvp-meeting-transcriber/web` |
| Modal        | `<dialog>` native, API helper berbasis ID (`MD...`) dipertahankan supaya page project turunan tidak berubah                                                    |
| Env rahasia  | `VITE_GOOGLE_API_KEY` tidak di-commit; diisi di `.env.local` / `.env.<mode>.local` / env CI                                                                    |

## Tahap

| #   | Branch             | Isi                                                                                                                                                                                                                    | Status  |
| --- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | `master`           | Snapshot awal, `npm install`, baseline (`tsc` 0 error, `build` OK, `check:standard` 0 error, lint seluruh project 321 masalah lama)                                                                                    | Selesai |
| 2   | `task/standalone`  | `App` selalu dirender, login selalu aktif, hapus `ShareApp.tsx` dan federation, `VITE_ROUTE_APP` kosong, identitas `vite-frontend-ts`, docs & skill                                                                    | Selesai |
| 3   | `task/vite-8`      | Vite 8, `@vitejs/plugin-react` 6, Node ≥22.12 (`.nvmrc`, `engines`), rapikan `vite.config.ts`                                                                                                                          | Selesai |
| 4   | `task/react-19`    | React 19.3, `@types` 19, `zustand` 5, `IconBase` + GX17 untuk `iconsax-react`, hapus `react-tagsinput` dan `memo` (tidak dipakai), `react-leaflet` 5, `antd` 5.29 + patch React 19, typeahead 6.4, `react-chartjs-2` 6 | Selesai |
| 5   | `task/router-v7`   | `react-router-dom` → `react-router` ^7                                                                                                                                                                                 | Selesai |
| 6   | `task/bootstrap-6` | `bootstrap@6.0.0-alpha.2` (pin persis), port theme, helper JS, markup `component/` & `common/`, CSS pihak ketiga, theme preview, aturan GX18, panduan migrasi                                                          | Selesai |
| 7   | `mfe`              | Dibuat dari `master` final: `@module-federation/vite`, `ShareApp.tsx`, prefix route, `$theme-main-wrapper`                                                                                                             | Selesai |

## Next Step (ditunda)

Urutan kerja yang disepakati (2026-12-07). Satu poin satu branch `task/<scope>`, di-merge ke `master`, lalu `master` → `mfe`.

| #   | Pekerjaan                                                                                                                                                                                                                                                                              | Status   |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| 1   | Uji browser React 19 sisa: typeahead (`AsyncTypeahead` lewat `SearchEmployee` dengan API di-mock, `Typeahead` sync), Leaflet (`/example/open-street-map`, `/example/coverage-area-osm`), Google Maps + `SearchPlaces`, `CustomLineChart` / `CustomPieChart` / `CustomVerticalBarChart` | Selesai  |
| 2   | **ESLint 10** (flat config `eslint.config.js`) + `typescript-eslint` 8 + `eslint-plugin-react-hooks` 7, ganti `.eslintrc.cjs`. Baseline lint seluruh project tidak boleh bertambah                                                                                                     | Selesai  |
| 3   | **React Compiler**: `babel-plugin-react-compiler` + `@rolldown/plugin-babel` (peer opsional `@vitejs/plugin-react` 6). Setelah poin 2 supaya pelanggaran _Rules of React_ terlihat lebih dulu                                                                                          | Selesai  |
| 4   | **antd 6**: `SelectTreeOption` (`popupClassName`, `showSearch`), CSS variable `_tree-select.custom.scss`, hapus `@ant-design/v5-patch-for-react-19` dari `main.tsx` (dan `ShareApp.tsx` di `mfe`)                                                                                      | Selesai  |
| 5   | **Datepicker**: `vanillajs-datepicker` → Bootstrap 6 Datepicker (`vanilla-calendar-pro`) lewat `useDatePickerHook`. Date range = dua kalender terhubung. `FormInputTimePicker` tetap `flatpickr` (keputusan 2026-12-07). Props tetap                                                   | Selesai  |
| 6   | **TypeScript 6.0** (`~6.0.3`, versi jembatan ke TS 7; keputusan 2026-12-07). Import CSS Swiper dari `CardSlider.tsx` dipindah ke `plugin/_vendor.plugin.scss`                                                                                                                          | Selesai  |
| 7   | **TypeScript 7**: menunggu `typescript-eslint` stable mendukung TS 7 (8.74 baru `< 6.1`; canary memakai alias `@typescript/native` → TS ≥ 7.1 beta). TS 7.0 tidak punya API compiler JS lama yang dipakai parser ESLint                                                                | Tertahan |

Catatan hasil uji poin 1:

-   Typeahead: menu, pilih opsi, `onChange`, dan navigasi keyboard jalan di React 19 tanpa error/warning. Menu memakai class `dropdown-menu` bawaan library; tampilannya sudah diatur lewat `.rbt-menu` di theme.
-   Google Maps memberi warning bahwa `google.maps.places.SearchBox` (dipakai `StandaloneSearchBox` di `SearchPlaces`) **tidak tersedia untuk pelanggan baru sejak 1 Maret 2025**. Key yang ada masih jalan; project dengan key baru perlu pindah ke Places API baru (`PlaceAutocompleteElement`).

Catatan hasil poin 2:

-   Lint seluruh project: aturan lama tetap 318 (`no-explicit-any` 263, `exhaustive-deps` 49, `react-refresh` 6). Ditambah 44 temuan aturan React Compiler dari `react-hooks` 7: `set-state-in-effect` 30, `refs` 6, `static-components` 4, `purity` 3, `immutability` 1. Temuan ini dikerjakan di poin 3, karena butuh uji perilaku di browser dan menyangkut hook inti (`useDataList`, `useDataDetail`) serta `Main.menu.tsx` (komponen menu didefinisikan di dalam komponen).
-   Aturan baru non-compiler sudah diperbaiki: `no-useless-assignment` (3) dan `@typescript-eslint/no-unused-expressions` (28; opsi `allowShortCircuit` + `allowTernary`, sisanya `cond ? fn() : null` diubah jadi `if`).
-   Lint seluruh project ±6 detik (sebelumnya memakai `parserOptions.project`, padahal tidak ada aturan bertipe).

Catatan hasil poin 3:

-   Jalur Babel (`babel-plugin-react-compiler` 1.0 + `@rolldown/plugin-babel` + `reactCompilerPreset()`). Jalur Rust (`react({ compiler: true })` dengan `oxc-transform-react`) masih eksperimental.
-   230 fungsi (komponen/hook) di 161 file dikompilasi. Tiga fungsi masih dilewati: `FormInputDatePicker` dan `FormInputDateRangePicker` (`import()` dinamis), diganti di poin 5 (lihat catatan poin 5).
-   Sebelum perbaikan 36 fungsi dilewati. Penyebabnya: default props yang tidak didukung (`{ ...obj }`, `'x' + uniqueId`, JSX, arrow yang mengembalikan objek), `found++` di callback (`Search*`, `Pagination`), `try/finally`, ref dibaca saat render (`Avatar`), fungsi dipakai sebelum dideklarasikan (`GlobalPrivate.context`). Aturan penulisannya dicatat di `gx-coding` → `coding-standard.md`.
-   `Main.menu.tsx`: `LinkMenu`, `LinkSubMenu`, `LinkMenuDropdown`, `MenuSection` dipindah ke level modul. State `pathNow` dihapus; grup terbuka dan link aktif dibaca dari `useLocation()`. Cara menulis item menu di `MainMenu` tidak berubah.
-   `react-hooks/set-state-in-effect` dimatikan (keputusan 2026-12-07): hook data project fetch saat mount dan input menyalin props ke state lewat `useEffect`. Aturan ini tidak menghalangi compiler.
-   Lint seluruh project: 317 (`no-explicit-any` 263, `exhaustive-deps` 48, `react-refresh` 6).
-   Build ±2,6 detik → ±4,9 detik.
-   Uji browser (API di-mock) dibandingkan dengan `master` sebelum compiler: menu sidebar, Accordion, Avatar fallback, tabel, Pagination, Nestable, hasil sama.

Catatan hasil poin 4:

-   `antd` 6.7, `@ant-design/cssinjs` 2.1; `@ant-design/v5-patch-for-react-19` dihapus.
-   `@ant-design/cssinjs` dipaksa satu versi lewat `overrides`. Tanpa itu `@ant-design/cssinjs-utils` membawa salinan 2.2, `StyleProvider layer` tidak terbaca, dan 273 aturan antd keluar tanpa layer (menimpa theme GX).
-   `SelectTreeOption`: `classNames.popup.root`, `suffix`, `showSearch.filterTreeNode`; inline style `width: 100%` diganti class `w-100`.
-   Theme: selector `.ant-select-selector` → `.ant-select` (antd 6 tidak punya elemen selector), placeholder `.ant-select-placeholder`, wadah tag `.ant-select-content`.
-   Hover node TreeSelect sekarang lewat class. Override variabel `--ant-tree-select-node-hover-*` sejak v5 tidak pernah berlaku (deklarasi token antd di luar layer); di mode gelap teks node yang di-hover dulu hitam di atas latar gelap.
-   Uji browser dibandingkan dengan v5 (`master` sebelum upgrade): tinggi, border, radius, warna kotak, popup, dan teks node sama di terang dan gelap; cari, centang, dan hapus tag sama.

Catatan hasil poin 5:

-   `vanillajs-datepicker` dihapus. Kalender memakai `Datepicker` dari `bootstrap` (dimuat lewat `loadBootstrapHelper`), dibungkus `hook/base/useDatePicker.hook.ts` (2 `useEffect`, callback lewat `useEffectEvent`). Konversi format lama (`dd/mm/yyyy`) ↔ ISO di `helper/datePicker.helper.ts`.
-   Nilai form tetap teks sesuai `format`. Input kalender tanpa atribut `name`: Bootstrap mengganti input bernama dengan input hidden ISO.
-   Date range: dua kalender terhubung (min To = From, max From = To). Nilai dibaca dari `value[startName]` / `value[endName]`.
-   `config` bertipe `DatePickerConfig` (`minDate`, `maxDate`, `datesDisabled`, `daysOfWeekDisabled`, `defaultViewDate`, `weekStart`, `vcpOptions`); kalender dibuat ulang saat nilainya berubah (`isApplyNewConfig`).
-   `isResetValue` hanya mendengar `hidden.bs.dialog` dari `<dialog>` terdekat (dulu semua modal di halaman).
-   Theme: CSS kalender ikut Bootstrap; warna GX lewat token `--datepicker-*` di `custom/_datepicker-dev.custom.scss`. Popup dipasang di `<body>` atau `<dialog>` terdekat; di `mfe` tetap kena wrapper karena class service ada di `<html>`.
-   React Compiler: 233 fungsi di 164 file dikompilasi, 0 dilewati (kegagalan `import()` dinamis hilang).
-   Lint seluruh project: 307 (`no-explicit-any` 255, `exhaustive-deps` 46, `react-refresh` 6); tipe vanillajs dan `any` di komponen datepicker hilang.
-   Uji browser (API di-mock): pilih/hapus tanggal, nilai `dd/mm/yyyy` sampai ke form, batas From–To, _Clear All_ di `/example/test` menyinkronkan input dan kalender, kalender di dalam dialog `ModalAdvanceFilter` (terpasang di dialog, di atas backdrop), terang dan gelap. Contoh baru di `/example/theme-preview` (Library pihak ketiga).
-   Input range di `ModalAdvanceFilter` terpotong (`07/11/`, masalah lama, sudah ada di `master` sebelum poin 5), diperbaiki di `task/advance-filter-daterange`: `width=''` dari `AdvanceSearch` menimpa default 650px `ModalMiddle` sehingga dialog jatuh ke 500px (sekarang `''` kembali ke default), dan `.row` range memakai `gx-0` karena gutter Bootstrap 6 berupa `gap` sehingga `pe-0`/`ps-0` tidak merapatkan input dengan kotak _to_.
-   `ConfirmAuthExpired` memakai `width="300"` (string tanpa `px`), sehingga `--dialog-width` tidak sah dan modal tampil 500px. Diperbaiki di `task/auth-expired-width`: pemanggil memakai `width={300}`, dan `ModalMiddle` memberi `px` pada string angka.

Catatan hasil poin 6:

-   `typescript` 5.9.3 → 6.0.3 (`~6.0.3`, karena `typescript-eslint` 8.74 butuh `< 6.1`). tsconfig tidak perlu diubah: tidak ada opsi yang deprecated di TS 6, dan `strict: false` / `types: ["node"]` sudah ditulis eksplisit.
-   Satu-satunya error baru: TS 6 memeriksa import efek samping (`noUncheckedSideEffectImports` aktif default), sehingga `import 'swiper/scss'` di `CardSlider.tsx` gagal. Import itu juga melanggar aturan theme (CSS library tidak diimpor dari TS), jadi CSS Swiper dipindah ke `plugin/_vendor.plugin.scss` (layer `components`, CSS +4,5 KB).
-   Uji coba TS 7.0.2 lewat `npx`: hasil sama (hanya error Swiper), `tsc` sekitar 2x lebih cepat. Belum dipasang karena ESLint (poin 7).
-   Lint 307 (tidak berubah), build, `check:standard`, React Compiler (233 fungsi, 0 dilewati) lolos.

Diputuskan tidak dikerjakan:

-   **`package-lock.json` tetap tidak di-commit** (`.gitignore`). Akibatnya versi dependency bisa berbeda antar mesin (mis. Sass 1.80 vs 1.108); jika terjadi, hapus `node_modules` lalu `npm install` ulang.
-   **React Router tetap v7.** v8 (butuh React ≥19.2.7, Node ≥22.22) tidak dipakai supaya `master` dan `mfe` sama dengan kontrak host.
-   **oxlint**: tidak dipakai; linter memakai ESLint 10.

Sudah selesai di tahap lain:

-   **Sass deprecation**: hilang saat theme diport (tahap 6), build 0 warning. Opsi `css.lightningcss.errorRecovery` sudah dihapus dari `vite.config.ts`.

## Di Luar Repo

-   Push ke `origin` (menunggu izin).
-   Repo di organisasi `globalxtreme`, lalu perbarui URL sumber boilerplate di docs.
-   Catatan "pindah repo" di README repo lama.
-   Koordinasi host: React 19, `react-router` v7, `@module-federation/vite`, Bootstrap 6, dan kendali dark mode (`data-bs-theme` di `<html>` milik host).
-   Skill `design-system` adalah salinan dari repo `gxone-design-system` (masih Bootstrap 5); pembaruan ke Bootstrap 6 dilakukan di repo sumber.
