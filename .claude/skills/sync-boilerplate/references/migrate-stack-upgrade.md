# Migrasi Stack: React 19, React Router 7, Vite 8, Bootstrap 6, ESLint 10, React Compiler, antd 6, Datepicker, TypeScript 6

Panduan untuk project turunan yang masih memakai stack lama boilerplate (`arbimauday/boilerplate-vite-ts`): React 18, `react-router-dom` 6, Vite 5, Bootstrap 5 + paket `gx-core-theme`. Boilerplate baru (`vite-frontend-ts`) sudah melewati semua langkah ini; urutan di sini sama dengan urutan pengerjaannya (`docs/roadmap-upgrade.md` di boilerplate).

Dijalankan dari langkah 2 `SKILL.md` jika `package.json` project masih berisi `react` ^18, `react-router-dom`, `bootstrap` ^5, atau `gx-core-theme`. **Ini perubahan kode `src/` (kategori E)**: jangan dikerjakan tanpa persetujuan user, dan jangan digabung dengan sinkron docs biasa.

## Sebelum Mulai

-   **Varian MFE.** Remote module berbagi React, Router, dan Bootstrap dengan host (singleton), jadi project varian `mfe` baru boleh dimigrasi setelah **host** (base app GX ONE) naik ke React 19, `react-router` 7, `@module-federation/vite`, dan Bootstrap 6. Tanyakan status host ke user; jika belum, hentikan. Langkah 1–8 berlaku untuk kedua varian, lalu kerjakan bagian _Khusus Varian MFE_ di bawah.
-   **Node ≥ 22.12** di lokal dan CI (Vite 8). Cek `node -v`.
-   Working tree bersih, branch kerja sendiri: `git switch -c task/upgrade-stack`.
-   **Sinkron kategori A dulu** (langkah 4 `SKILL.md`) supaya `check-standard.mjs` sudah berisi GX17 dan GX18, serta `docs/theme-bootstrap6.md` sudah ada. Keduanya dipakai sebagai daftar kerja.
-   Catat baseline: `npx tsc -p tsconfig.app.json --noEmit`, `npm run build`, `npm run check:standard -- --json > /tmp/baseline.json` (jumlah error per aturan).
-   Commit setiap tahap terpisah (mis. `chore(build): vite 8`, `feat: react 19`, `feat(route): react-router 7`, `feat(theme): bootstrap 6`, `chore(lint): eslint 10`, `feat: react compiler`, `feat: antd 6`, `feat(form): bootstrap datepicker`, `chore: typescript 6`), supaya mudah dibatalkan per tahap.

Acuan file boilerplate dibaca dengan `git show boilerplate/<branch>:<path>` (`<branch>` = `master` atau `mfe`, langkah 1 `SKILL.md`). Daftar file bersama yang berubah sejak boilerplate lama:

```bash
SNAP=$(git log boilerplate/<branch> --format=%h --grep='initial snapshot' | tail -1)
git diff --stat $SNAP boilerplate/<branch> -- src ':!src/page/example' ':!src/asset/theme'
```

File bersama (`component/`, `common/`, `helper/`, `hook/`, `config/`, `root/`, `route/`, `main.tsx`, `App.tsx`) yang **tidak pernah diubah project** cukup diambil utuh dengan `git checkout boilerplate/<branch> -- <file>`. Yang pernah diubah project di-merge per file (`git diff $SNAP boilerplate/<branch> -- <file>`). Tampilkan daftarnya ke user sebelum menimpa.

## 1. Vite 8

1. `package.json`: `vite` ^8, `@vitejs/plugin-react` ^6, `@types/node` ^22, `"engines": { "node": ">=22.12.0" }`; `.nvmrc` berisi `22`.
2. `vite.config.ts`: merge dari boilerplate. Yang berubah:
    - `build.rollupOptions` → `build.rolldownOptions`.
    - `manualChunks` berbentuk objek dihapus (tidak didukung Rolldown).
    - Alias `@` lewat `fileURLToPath(new URL('./src', import.meta.url))`.
    - Opsi yang bukan opsi Vite (`force`, `build.assets`, `css.preprocessorOptions.scss.api`) dihapus.
    - `resolve.dedupe: ['react', 'react-dom']` (lihat langkah 2).
3. `tsconfig.node.json`: aktifkan `"noEmit": true`, lalu hapus `vite.config.js` sisa build. Tanpa itu `tsc -b` menulis `vite.config.js`, yang dibaca Vite lebih dulu daripada `vite.config.ts`, sehingga `npm run dev` memakai config versi build terakhir.
4. `npm install`, lalu `npm run build`.

## 2. React 19

1. Dependency: `react`, `react-dom` ^19, `@types/react`, `@types/react-dom` ^19, `zustand` ^5, `react-leaflet` ^5, `react-chartjs-2` ^6, `react-bootstrap-typeahead` ^6.4, `antd` (langsung ke ^6, lihat langkah 7). Hapus `memo` dan `react-tagsinput` jika tidak dipakai; jika `react-tagsinput` dipakai, tanya user penggantinya (paket ini tidak mendukung React 19).
2. Library yang masih membawa React 18 di `dependencies`-nya (contoh `react-nestable`) dipaksa ke React project lewat `overrides` di `package.json`, ditambah `resolve.dedupe` di `vite.config.ts`. Gejalanya error React #525 atau _Invalid hook call_. Cek dengan `npm ls react`: semua harus `deduped`.
3. Perbaikan yang ditunjukkan `tsc`:
    - `JSX.Element` → `ReactElement` (namespace `JSX` global dihapus).
    - `useRef<T>()` tanpa argumen → `useRef<T>(null)`; callback ref tidak boleh mengembalikan nilai (`ref={(el) => { x = el }}`).
    - Komponen fungsi dengan `Komponen.defaultProps` → default di destructuring props.
4. **Ikon `iconsax-react`** dirender lewat `IconBase` (React 19 mengabaikan `defaultProps` library, ikon tanpa props jadi tidak terlihat). Ambil `component/general/IconBase.tsx` beserta tipenya, lalu perbaiki semua temuan **GX17**: `<Trash size="16" />` → `<IconBase icon={Trash} size="16" />`.
5. **Default import paket CommonJS** yang hasilnya objek `{ default }` (error React #130, _Element type is invalid_): ambil `helper/base/cjsDefault.helper.ts`, lalu `const PhoneInput = cjsDefaultHelper(PhoneInputModule)`. Contoh di boilerplate: `react-phone-input-2`, `react-nestable`.
6. **zustand 5**: selector yang mengembalikan objek/array baru (`useStore((s) => ({ a: s.a, b: s.b }))`) memicu _Maximum update depth exceeded_. Pakai selector per nilai atau bungkus dengan `useShallow` dari `zustand/react/shallow`.
7. Uji di browser: form dengan time picker, typeahead, peta Leaflet, chart, `SelectTreeOption` (antd).

## 3. React Router 7

1. Ganti dependency `react-router-dom` dengan `react-router` ^7.
2. Semua import: `'react-router-dom'` → `'react-router'`. `RouterProvider` diimpor dari `'react-router/dom'` (di `main.tsx`).

    ```bash
    grep -rl "react-router-dom" src | xargs perl -pi -e "s/'react-router-dom'/'react-router'/g"
    ```

3. Perilaku splat route berubah (`v7_relativeSplatPath`): `Link`/`navigate` dengan path relatif (`to="detail"`, `to="../"`) di dalam route `/*` perlu dicek. Path absolut (`basenameRoute + ...`, pola boilerplate) tidak terdampak.

## 4. Bootstrap 6 dan Theme

Bagian terbesar. Acuan lengkapnya `docs/theme-bootstrap6.md` (struktur theme, layer, token, padanan class §4, CSS library §5).

1. **Dependency**: `bootstrap` `6.0.0-alpha.2` (pin persis, tanpa `^`), `@floating-ui/dom`, `@ant-design/cssinjs`, `vanilla-calendar-pro`. Hapus `gx-core-theme` dan `@popperjs/core`.
2. **Theme**: ambil `src/asset/theme/` dari boilerplate utuh. Style khusus project dari `theme-config.scss` / `custom/` lama dipindah ke `custom/_app.custom.scss` (atau `custom/_<nama>.custom.scss` baru) di dalam `@layer custom`, dengan:
    - `var(--bs-<warna>)` → `var(--gx-<warna>)` (§3.2), juga di TS (mis. `styles` react-select);
    - mixin/kelas breakpoint ke breakpoint Bootstrap 6 (`lg` 1024px, `xl` 1280px, `xxl` → `2xl`);
    - wrapper `.customer { ... }` dilepas (standalone merender di root).
3. **CSS library** tidak lagi diimpor dari file `.ts`/`.tsx` (`import 'flatpickr/...css'`, `'react-bootstrap-typeahead/css/...'`, `'leaflet/dist/leaflet.css'`, `'react-phone-input-2/lib/...'`). Hapus import tersebut; CSS-nya dimuat di `plugin/_vendor.plugin.scss`. Library baru yang membawa CSS ditambahkan ke sana.
4. **Entry**: `index.html` memuat font Inter; `main.tsx` membungkus `RouterProvider` dengan `<StyleProvider layer>` (antd masuk `@layer antd`). Ambil dari boilerplate.
5. **Helper dan komponen bersama**: ambil versi boilerplate (daftar dari perintah di _Sebelum Mulai_). API berbasis ID tetap sama (`actionModal(MDxxx)`, `actionOffCanvas(OCxxx)`, `actionTooltip`, `notifyToastHelper`), sehingga page project tidak perlu diubah, kecuali:

    | Lama                                                                                   | Baru                                                           |
    | -------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
    | Argumen `zIndex` di `actionModal` / `actionOffCanvas`                                  | Dihapus (`<dialog>` selalu di top layer)                       |
    | Prop `zIndex`, `isCentered`, `styleDialog`, `isRemoveConfirm` di `Modal*`/`OffCanvas*` | Dihapus; lebar lewat prop `width`                              |
    | Prop `isDefault` di `FormCheckbox`                                                     | Dihapus                                                        |
    | Event `shown.bs.modal`, `hidden.bs.offcanvas`, `*.bs.dropdown`                         | `shown.bs.dialog`, `hidden.bs.drawer`, `*.bs.menu`             |
    | `document.querySelector('.modal')`                                                     | `document.querySelectorAll('dialog.dialog')` / `dialog.drawer` |
    | Atribut dark mode `data-bs-theme-<service>`                                            | `data-bs-theme` di `<html>` (lewat `actionThemeMode`)          |

    Prop yang dihapus ditunjukkan `tsc`; hapus dari pemanggil.

6. **Markup di `page/` dan komponen milik project**: jalankan `npm run check:standard`, lalu perbaiki semua temuan **GX18** dengan tabel `docs/theme-bootstrap6.md` §4. Setiap temuan sudah menyebut padanannya (`col-md-6` → `md:col-6`, `btn-primary` → `btn-solid theme-primary`, `dropdown-item` → `menu-item`, ...). Markup modal/off-canvas/dropdown buatan sendiri sebaiknya diganti komponen `Modal*`, `OffCanvas*`, `DropdownBtnPrimary`, bukan ditulis ulang manual.
7. **Cek visual**: buka `/example/theme-preview` dan halaman project di mode terang dan gelap. Jika folder `page/example/` sudah dihapus, ambil sementara `page/example/themePreview/` beserta path dan route-nya dari boilerplate, lalu hapus lagi setelah cek. Yang perlu diklik: menu/dropdown, tooltip, toast, modal, off-canvas (tutup lewat tombol, Escape, backdrop), tab, accordion, dan popup library (react-select, TreeSelect, phone input, time picker). Gejala umum dan penyebabnya ada di `docs/theme-bootstrap6.md` §8.

## 5. ESLint 10

Bisa dikerjakan terpisah dari langkah 1–4 (juga untuk project yang stack-nya sudah baru tapi masih punya `.eslintrc.cjs`).

1. Catat baseline per aturan: `npx eslint . --ext ts,tsx -f json -o /tmp/lint-before.json`.
2. Dependency: hapus `@typescript-eslint/eslint-plugin` dan `@typescript-eslint/parser`; pasang `eslint` ^10, `@eslint/js` ^10, `typescript-eslint` ^8, `eslint-plugin-react-hooks` ^7, `eslint-plugin-react-refresh` ^0.5, `globals`. `typescript-eslint` 8 butuh TypeScript `< 6.1`.
3. Hapus `.eslintrc.cjs`, ambil `eslint.config.js` dari boilerplate (`git checkout boilerplate/<branch> -- eslint.config.js`). Jika `.eslintrc.cjs` project punya aturan tambahan, pindahkan ke blok `rules`.
4. `package.json` script `lint`: buang `--ext ts,tsx` (opsi ini tidak ada di flat config).
5. Aturan baru di preset:
    - `no-useless-assignment` dan `@typescript-eslint/no-unused-expressions`: perbaiki. Statement `cond ? fn() : null` → `if (cond) { fn() }`. Untuk file bersama, ambil versi boilerplate.
    - Aturan React Compiler dari `react-hooks` 7 (`static-components`, `refs`, `purity`, `immutability`): catat jumlahnya, diperbaiki di langkah 6. `set-state-in-effect` dimatikan di `eslint.config.js` boilerplate.
6. Bandingkan dengan baseline: aturan lama (`no-explicit-any`, `exhaustive-deps`, `react-refresh`) tidak boleh bertambah.

## 6. React Compiler

Setelah langkah 2 (React 19) dan 5 (ESLint 10).

1. Dependency: `@rolldown/plugin-babel` ^0.3, `@babel/core`, `babel-plugin-react-compiler` ^1.
2. `vite.config.ts`: `plugins: [react(), babel({ presets: [reactCompilerPreset()] })]` (`babel` dari `@rolldown/plugin-babel`, `reactCompilerPreset` dari `@vitejs/plugin-react`). Merge dari boilerplate.
3. Ambil versi boilerplate untuk file bersama yang diperbaiki agar bisa dikompilasi (jika tidak pernah diubah project): `Main.menu.tsx` (komponen menu dipindah ke level modul, status dari `useLocation`), `Avatar.tsx`, `Accordion.tsx` (`useId`), `TextDefault.tsx`, `Pagination.tsx`, `GlobalPrivate.context.tsx`, `Search*`, `SelectOption*Branch*`, `SelectOptionColor`, `*WithActionFormCRUD.logic.tsx`, `ConfirmRemoveList.logic.tsx`, `ModalConfirmLogout.tsx`, `CardTitle.tsx`, `CardSettingDataList.tsx`, `useSearchFormRequest.hook.ts`, `OpenStreetMap.logic.tsx`. `Main.menu.tsx` hampir selalu diubah project (daftar menu): ambil bagian atas file (komponen `LinkMenu`, `LinkSubMenu`, `LinkMenuDropdown`, `MenuSection`) dan pertahankan isi `MainMenu`.
4. Perbaiki temuan lint `static-components`, `refs`, `purity`, `immutability` di kode project sampai 0.
5. Pola yang membuat compiler melewati komponen tanpa pesan lint (lihat `gx-coding` → `coding-standard.md` bagian TypeScript dan Lint): default props berupa `{ ...obj }`, `'x' + id`, JSX, atau arrow yang mengembalikan objek; `x++` pada variabel yang ditangkap callback; `try/finally`; `||`/`?.`/ternary di dalam `try`. Cari dengan `grep -rnE "= \{ \.\.\.|' \+ uniqueId,|= <>|finally \{" src`.
6. Uji di browser: menu sidebar (grup terbuka sesuai halaman, link aktif), form dan list utama.

## 7. antd 6

1. Dependency: `antd` ^6, `@ant-design/cssinjs` ~2.1 (sama dengan versi yang dipakai antd), hapus `@ant-design/v5-patch-for-react-19` dan import-nya di `main.tsx` (varian MFE: juga `ShareApp.tsx`).
2. `package.json` → `overrides`: `"@ant-design/cssinjs": "$@ant-design/cssinjs"`. Tanpa ini `@ant-design/cssinjs-utils` bisa membawa salinan lain, `StyleProvider layer` tidak terbaca, dan semua style antd keluar tanpa layer sehingga menimpa theme GX. Cek: `npm ls @ant-design/cssinjs` hanya satu versi (`deduped`). Jika masih ada salinan bersarang, hapus `node_modules` dan `package-lock.json` lokal lalu `npm install`.
3. `SelectTreeOption`: `popupClassName` → `classNames={{ popup: { root } }}`, `suffixIcon` → `suffix`, `filterTreeNode` pindah ke `showSearch={{ filterTreeNode }}`. Ambil dari boilerplate jika tidak diubah project. Cari pemakaian antd lain: `grep -rn "from 'antd'" src`.
4. Theme (ambil dari boilerplate): antd 6 tidak punya `.ant-select-selector`; kotak input adalah elemen `.ant-select`. Selector diganti di `base/_vendor.scss`, `base/_dark-mode.scss`, `config.support.scss`; placeholder `.ant-select-placeholder`, wadah tag `.ant-select-content`. `custom/_tree-select.custom.scss` memakai class (`.<service>-antd .ant-select-tree-node-content-wrapper:hover`), bukan variabel `--ant-*`: deklarasi token antd selalu di luar layer sehingga override variabel dari layer `custom` tidak berlaku.
5. Uji: TreeSelect terang dan gelap (tinggi 36px, border, hover node, popup di atas modal), cari, centang, hapus tag.

## Khusus Varian MFE

Acuan: branch `mfe` boilerplate dan `README.md` root bagian _Module Federation (host contract)_.

1. **Plugin federation**: hapus `@originjs/vite-plugin-federation`, pasang `@module-federation/vite`. Ambil blok `federation({...})` dari `vite.config.ts` boilerplate, dengan nama remote project yang sudah ada (`gxone-fe-<service>`, jangan diubah karena dirujuk host):
    - `exposes: { './App': './src/ShareApp.tsx' }`, `filename: 'remoteEntry.js'`.
    - `shared` sebagai singleton: `react`, `react-dom`, `react-router` (bukan `react-router-dom` lagi), `zustand`, `bootstrap`. `bootstrap` wajib dibagi: jika host dan remote masing-masing memuat JS Bootstrap, data API terpasang dua kali dan menu langsung tertutup lagi.
    - `bundleAllCSS: true`. Tanpa ini CSS aplikasi tidak dimuat di host (dengan `cssCodeSplit: false`).
    - `base: env.VITE_DOMAIN_URL` (lewat `loadEnv`) dan `server.origin`.
2. **`src/ShareApp.tsx`**: ambil dari boilerplate. Isinya theme (`theme-config.scss`), `loadBootstrapHelper()`, `<StyleProvider layer>`, `<App />`, dan `<ConfirmAuthExpired />`. `ShareApp` lama yang mengimpor `bootstrap-icons` dan memanggil `console.clear()` diganti.
3. **`main.tsx`, `App.tsx`, `manageAuth.helper.ts`**: merge dari boilerplate (`App isDevelopment`, route login hanya saat dev, `manageLoginPath` ke `/login` host di luar dev). Import router dari `react-router`.
4. **Theme**: `theme-config.scss` mengisi `$theme-main-wrapper: '<service>'` lewat `@use './base/variable' with (...)` sebelum `@use './theme'`. Style project lama yang dulu ada di blok `.<service> { ... }` dipindah ke `custom/` (sudah dibungkus `gx.theme-wrapper`). Atribut lama `data-bs-theme-<service>` dan selector `:root[data-bs-theme-<service>='dark']` diganti aturan dark mode di `docs/theme-bootstrap6.md` 2.3.
5. **Env**: `VITE_ROUTE_APP=/<service>` dan `VITE_DOMAIN_URL` tetap seperti project lama.
6. **Uji dengan host**: build remote, jalankan `vite preview`, lalu muat dari host yang sudah di-upgrade (atau host lokal minimal dengan konfigurasi dari README). Cek: halaman tampil di `/<service>/*`, tidak ada error React #525 / _Invalid hook call_ (React ganda), CSS remote dimuat dari domain remote, menu dan dialog bekerja, dark mode.

## 8. Datepicker (Bootstrap 6)

Setelah langkah 4 (Bootstrap 6) dan 6 (React Compiler). `vanillajs-datepicker` diganti Bootstrap 6 Datepicker (`vanilla-calendar-pro`); `FormInputTimePicker` tetap `flatpickr`.

1. Ambil dari boilerplate: `helper/datePicker.helper.ts`, `type/datePicker.type.ts`, `hook/base/useDatePicker.hook.ts`, tipe `UseDatePickerHook` di `hook/type/hook.type.ts`, `component/form/FormInputDatePicker.tsx`, `component/form/FormInputDateRangePicker.tsx`, dan `component/form/type/componentForm.type.ts` (bagian Form Input Date). Hapus `component/form/type/vanillajsDatepicker.type.ts`.
2. Theme: ambil `custom/_datepicker-dev.custom.scss`, hapus `meta.load-css('vanillajs-datepicker/css/datepicker')` di `plugin/_vendor.plugin.scss`.
3. `npm uninstall vanillajs-datepicker`.
4. Pemanggil tidak perlu diubah: nilai tetap teks sesuai `format` (default `dd/mm/yyyy`), props sama. Yang berubah:
    - `config` memakai `DatePickerConfig`: `minDate`, `maxDate`, `datesDisabled`, `daysOfWeekDisabled`, `defaultViewDate`, `weekStart`, plus `vcpOptions` (opsi `vanilla-calendar-pro`). Opsi vanillajs lain (`autohide`, `todayBtn`, `language`, ...) tidak berlaku; cari dengan `grep -rn "config={" src | grep -i date`.
    - `FormInputDateRangePicker` berupa dua kalender terhubung: To tidak bisa sebelum From, From tidak bisa setelah To. Nilai dibaca dari `value[startName]` / `value[endName]` (dulu selalu `fromDate` / `toDate`).
    - `actions.onChange(name, value, event)`: `event` sekarang `Event` dari Bootstrap (`change.bs.datepicker`), bisa kosong saat tombol hapus.
    - Kode yang membaca `input[name=...]` milik datepicker: input kalender tidak lagi punya `name` (Bootstrap mengganti input bernama dengan input hidden ISO).
    - Gaya lama `.datepicker-dropdown`, `.datepicker-cell` di theme project dipindah ke token `--datepicker-*` pada `[data-vc='calendar']`.
5. Uji: pilih dan hapus tanggal, nilai masuk ke form, reset form dari luar (mis. _Clear All_ `AdvanceSearch`), batas From–To, kalender di dalam modal, terang dan gelap.

## 9. TypeScript 6

Setelah langkah 5 (ESLint 10). TS 7 belum dipakai karena `typescript-eslint` stable baru mendukung `< 6.1`.

1. `npm install -D typescript@~6.0.3` (tilde: jangan sampai naik ke 6.1 sebelum `typescript-eslint` mendukungnya).
2. `npx tsc -p tsconfig.app.json --noEmit`. Yang biasa muncul:
    - `TS2882` pada import efek samping (`import 'paket/style.css'`): TS 6 memeriksanya secara default. Pindahkan CSS ke `plugin/_vendor.plugin.scss` (langkah 4.3); contoh boilerplate: `swiper/scss` dari `CardSlider.tsx`.
    - `TS5101` opsi deprecated (`baseUrl`, `moduleResolution: "node"`, `target: "ES5"`, `downlevelIteration`, ...): ikuti `tsconfig.app.json` boilerplate.
    - Default TS 6 berubah (`strict` aktif, `types` kosong): pastikan `strict` dan `types` ditulis eksplisit di tsconfig project.
3. `npm run lint`: tidak boleh muncul peringatan versi TypeScript tidak didukung.

## 10. Verifikasi dan Catat

1. `npx tsc -p tsconfig.app.json --noEmit`, `npm run build`, `npm run check:standard` (GX17 dan GX18 harus 0), lint file yang diubah tidak bertambah masalah.
2. `npm ls react react-dom`: hanya satu versi.
3. Perbarui **Versi boilerplate** di `docs/specs/000-project/bootstrap.md` (`git rev-parse --short boilerplate/<branch>`) dan catat stack baru di `docs/specs/000-project/architecture.md` jika ada.
4. Jangan commit/merge kecuali diminta. Laporkan ke user: tahap yang selesai, temuan yang dikecualikan (lewat `docs/standard-exceptions.md`), dan halaman yang belum dicek visual.
