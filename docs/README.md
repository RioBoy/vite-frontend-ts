# Boilerplate GX ONE: Dokumentasi Developer

Index dokumentasi project. Instalasi, varian boilerplate, dan konvensi nama service ada di `README.md` root project.

Path file di dokumentasi ini relatif terhadap `src/` (mis. `page/example/...` berarti `src/page/example/...`), kecuali yang jelas berada di root project seperti `vite.config.ts`, `.env*`, atau `README.md`.

| Lokasi                                              | Isi                                                                                                                                                              |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.claude/` (lihat [ai-assisted.md](ai-assisted.md)) | **Aturan menulis kode, skill, dan hook AI**. Berlaku untuk developer dan AI                                                                                      |
| `docs/general-specs/`                               | **General spec**: PRD bersama tim BE, FE, dan mobile. Read-only, rujukan untuk spec FE                                                                           |
| `docs/specs/`                                       | **Spec-Driven Development FE**: maksud, kebutuhan, dan riwayat keputusan per fitur. Prosedur dan template ada di skill `sdd`, `init-service`, `sync-boilerplate` |
| `docs/`                                             | Index ini, dokumen pendukung, dan dokumen domain (peta fitur, glossary, logika bisnis)                                                                           |

Dokumen domain dibuat di `docs/` dari template skill `sdd` (`.claude/skills/sdd/templates/docs/`) setelah ada fitur besar dan disetujui user.

## Aturan, Skill, dan Hook AI

Aturan menulis kode, skill Claude Code (`gx-coding`, `design-system`, `sdd`, `init-service`, `sync-boilerplate`), dan hook dijelaskan di [ai-assisted.md](ai-assisted.md), termasuk daftar reference `gx-coding` yang bisa dibaca langsung oleh developer.

## Spec dan Dokumen Lain

| File                                                                                               | Isi                                                                                              |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| [specs/README.md](specs/README.md)                                                                 | Ringkasan Spec-Driven Development: struktur folder, status, dan perintah skill                   |
| [ai-assisted.md](ai-assisted.md)                                                                   | Katalog aturan, skill, dan hook Claude Code                                                      |
| [general-specs/README.md](general-specs/README.md)                                                 | Aturan memakai general spec                                                                      |
| [open-street-map.md](open-street-map.md)                                                           | Status OpenStreetMap dan panduan pemakaian komersial                                             |
| [legacy-names.md](legacy-names.md)                                                                 | Nama lama (typo) yang sudah diperbaiki di boilerplate, untuk menyalin kode dari project lama     |
| [coverage-area-osm.md](coverage-area-osm.md)                                                       | Migrasi Coverage Area dari Google Maps ke OpenStreetMap                                          |
| [theme-bootstrap6.md](theme-bootstrap6.md)                                                         | Theme GX di Bootstrap 6: layer, token, padanan class Bootstrap 5 → 6, CSS library, theme preview |
| [roadmap-upgrade.md](roadmap-upgrade.md)                                                           | Catatan kerja upgrade boilerplate (untuk pengelola boilerplate)                                  |
| [migrate-stack-upgrade.md](../.claude/skills/sync-boilerplate/references/migrate-stack-upgrade.md) | Panduan migrasi project turunan ke React 19, React Router 7, Vite 8, Bootstrap 6                 |

## Gambaran Umum

Boilerplate untuk membuat aplikasi baru di platform GX ONE. Branch ini (`mfe`) adalah varian **micro-frontend**: di-expose lewat Module Federation dan dimuat base app GX ONE (host) di `VITE_ROUTE_APP/*` (mis. `/customer/*`). Kontrak dengan host ada di `README.md` root bagian _Module Federation_. Varian standalone ada di branch `master`; lihat `docs/ai-assisted.md` bagian _Sumber Boilerplate_.

### Entry point

| File                       | Peran                                                                                                                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/ShareApp.tsx`         | Entry Module Federation (`./App`): memuat theme dan JS Bootstrap, merender `<App />` dan dialog token kedaluwarsa. Dipakai host                                                                      |
| `src/main.tsx`             | Entry dev lokal: `ROUTE_APP/*` dirender `<App isDevelopment />` (dengan halaman login), `/` diarahkan ke dashboard                                                                                   |
| `src/App.tsx`              | Daftar route. Page di-load dengan `lazy()` dan dibungkus `SuspenseLayout` (judul + cek permission). Route publik (`AuthRoute`) hanya saat `isDevelopment`; di host login memakai `/login` milik host |
| `src/route/Auth.route.tsx` | Route halaman login (`page/auth/Login.page.tsx`)                                                                                                                                                     |

### Halaman bawaan

| Halaman                                          | Path                         | Fungsi                                                                                         |
| ------------------------------------------------ | ---------------------------- | ---------------------------------------------------------------------------------------------- |
| `page/auth/Login.page.tsx`                       | `/customer/login` (dev)      | Login: `authLogin` → simpan `ls_token` → ke dashboard                                          |
| `page/dashboard/Dashboard.page.tsx`              | `/customer/dashboard`        | Halaman awal                                                                                   |
| `page/example/test/ExampleTest.page.tsx`         | `/customer/example/test`     | **Contoh acuan** page list: `useDataListHook` + `AdvanceSearch` + store + tabel + `Pagination` |
| `page/example/nestable/ExampleNestable.page.tsx` | `/customer/example/nestable` | Contoh nested list (drag & drop)                                                               |

## Tech Stack

-   React 19 + TypeScript 6.0 (`strict: false`; TS 7 menunggu dukungan `typescript-eslint`), React Compiler (`babel-plugin-react-compiler` lewat `@rolldown/plugin-babel`)
-   Vite 8 (Rolldown, minify CSS lightningcss), Node ≥22.12. Module Federation lewat `@module-federation/vite` (remote `gxone-fe-<service>`, `vite.config.ts`)
-   React Router v7 (paket `react-router`; `RouterProvider` dari `react-router/dom`). Jangan impor dari `react-router-dom`
-   Zustand 5 (store data referensi)
-   Bootstrap 6 (`6.0.0-alpha.2`; dialog, drawer, menu, tooltip lewat JS Bootstrap), theme GX sementara di `src/asset/theme/` (lihat [theme-bootstrap6.md](theme-bootstrap6.md)), SCSS
-   Ant Design 6 (terbatas, mis. `SelectTreeOption`; style di `@layer antd` lewat `StyleProvider layer`, `@ant-design/cssinjs` dipaksa satu versi lewat `overrides`), `rc-image` (preview gambar), `react-select`
-   Axios, lodash, moment
-   Icon: `iconsax-react` (utama, lewat `IconBase`), `react-feather`, `bootstrap-icons`
-   Tanggal: Bootstrap 6 Datepicker (`vanilla-calendar-pro`, lewat `useDatePickerHook`) untuk `FormInputDatePicker` / `FormInputDateRangePicker`; jam tetap `flatpickr` (`FormInputTimePicker`)
-   Lainnya: Quill (`TextEditor`), `react-phone-input-2`, Chart.js, Google Maps (`@react-google-maps/api`), Swiper

## Scripts

| Script                                                             | Fungsi                                             |
| ------------------------------------------------------------------ | -------------------------------------------------- |
| `npm run dev`                                                      | Dev server di port 7000                            |
| `npm run build`                                                    | `tsc -b` lalu `vite build`                         |
| `npm run build:production` / `build:staging` / `build:development` | Build per mode                                     |
| `npm run preview`                                                  | Preview hasil build                                |
| `npm run lint`                                                     | ESLint 10 (`eslint.config.js`, `--max-warnings 0`) |
| `npm run format`                                                   | Prettier untuk semua file                          |

## Environment

File: `.env`, `.env.development`, `.env.staging`, `.env.production`. Semua variabel dibaca **hanya** di `src/config/env.config.ts`, lalu diimpor sebagai konstanta.

| Kelompok | Konstanta di `env.config.ts`                                                                                                                                             | Variabel                                              |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| Mode     | `MODE_BUILD`, `MODE_ENV`, `LOCAL_DEV_MODE`, `BUILD_DEVELOPMENT`/`STAGING`/`PRODUCTION`                                                                                   | `VITE_BUILD`, mode Vite                               |
| Service  | `ROUTE_APP`, `STYLE_THEME_MODE`                                                                                                                                          | `VITE_ROUTE_APP`, `VITE_STYLE_THEME_MODE`             |
| Base API | `BASE_API`, `BASE_API_AUTH`, `BASE_API_BUSINESS`, `BASE_API_ENTERPRISE`, `BASE_API_HR_MANAGEMENT`, `BASE_API_INVENTORY`, `BASE_API_NETWORK`, `BASE_API_SALES_MANAGEMENT` | `VITE_BASE_API_*`                                     |
| Storage  | `BASE_API_STORAGE`, `BASE_API_STORAGE_LINK`, `BASE_API_WEB_STORAGE`                                                                                                      | `VITE_BASE_API_STORAGE*`, `VITE_BASE_API_WEB_STORAGE` |
| API key  | `GOOGLE_API_KEY`                                                                                                                                                         | `VITE_GOOGLE_API_KEY`                                 |
| Token    | `NETWORK_API_TOKEN`                                                                                                                                                      | `VITE_NETWORK_API_TOKEN`                              |

`VITE_GOOGLE_API_KEY` dan nilai rahasia lain **tidak di-commit**: di `.env` dibiarkan kosong, nilainya diisi di `.env.local` atau `.env.<mode>.local` (di-ignore git) atau env CI.

Variabel lain di `.env` yang dipakai di luar `env.config.ts`: `VITE_DOMAIN_PATH_FILE` (`helper/base/pathFile.helper.ts`) dan `VITE_DOMAIN_URL` (`base` build di `vite.config.ts`: URL publik remote, sehingga chunk dan aset dimuat dari domain remote).

Saat menambah service backend baru:

1. Tambahkan `VITE_BASE_API_<NAMA>` ke **semua** file `.env*`.
2. Tambahkan konstanta `BASE_API_<NAMA>` di `env.config.ts`.
3. Buat `service/api/<service>/_<service>.endPoint.ts` (lihat [api-state-data-flow.md](../.claude/skills/gx-coding/references/api-state-data-flow.md)).

Helper mode build: `helper/env.helper.ts` (`isBuildDevelopment`, `isBuildStaging`, `isBuildProduction`).

## Login Saat Development

-   Buka `/login` dan login, atau
-   Isi key `ls_token` di localStorage secara manual dengan token auth.

Key localStorage ada di `src/config/localStorage.config.ts`. Key role, permission, dan tema diberi awalan dari `STYLE_THEME_MODE` (`ls_<service>_roles`, `ls_<service>_permissions`, `ls_<service>_theme`).

## Checklist Membuat Project Baru dari Boilerplate

1. Jalankan **inisialisasi service** (skill `init-service`, minta AI "inisialisasi project ini"). Checklist-nya ada di `docs/specs/000-project/bootstrap.md` dan mencakup:
    - penggantian nama service `customer` per lokasi (README root, _Service Naming Convention_), termasuk `DOMAIN`, `package.json`, `index.html`, judul README root, dan `CLAUDE.md`
2. Tempel general spec ke `docs/general-specs/<service>-general-spec.md` (jika sudah ada), lalu isi `docs/specs/000-project/product.md` dan `architecture.md` (`/sdd project`).
3. Isi base API service di `.env*` dan `env.config.ts`, lalu catat di `docs/specs/000-project/architecture.md` bagian 2.
4. Siapkan role/permission: buat `config/access.config.ts` dan aktifkan pemanggilan API akses di `_getAccess` (`context/GlobalPrivate.context.tsx`). Lihat [page.md](../.claude/skills/gx-coding/references/page.md) bagian 1e.
5. Ganti atau hapus `page/example/` beserta route, path, menu, `service/api/sales/`, `store/sales/`, config contoh (`config/test.config.ts`, `config/dummy.config.ts`, konstanta `LINK_REDIRECT_CUSTOMER` di `config/env.config.ts`), baris `src/page/example/...` di `docs/standard-exceptions.md`, dan `docs/specs/001-example-test/`.
