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

-   **Datepicker**: pindah dari `flatpickr` / `vanillajs-datepicker` ke `vanilla-calendar-pro` bawaan Bootstrap 6. Tahap terpisah setelah tahap 6.
-   **TypeScript 7**: project contoh memakai `typescript ~7.0`. Perlu cek dukungan `typescript-eslint` dan `tsc -b` sebelum naik.
-   **oxlint**: pengganti ESLint di project contoh. Perlu memetakan aturan ESLint yang dipakai (`react-hooks`, `no-explicit-any`, `react-refresh`) dan memastikan `check:standard` tidak bergantung pada ESLint.
-   **ESLint 9 / flat config**: alternatif jika oxlint belum dipakai; ESLint 8 sudah tidak didukung.
-   **React Compiler**: ditunda dari tahap 3 ke setelah React 19 (di React 18 butuh `react-compiler-runtime`). Pasang `babel-plugin-react-compiler` + `@rolldown/plugin-babel` (peer opsional `@vitejs/plugin-react` 6).
-   **antd 6**: tahap 4 memakai antd 5.29 + `@ant-design/v5-patch-for-react-19` (diimpor di `main.tsx`). antd 6 mengubah `TreeSelect` (`popupClassName`, `showSearch`) dan CSS variable yang dipakai `_tree-select.custom.scss`; naikkan bersama port theme (tahap 6) atau sesudahnya, lalu hapus patch.
-   **`eslint-plugin-react-hooks` 7**: ditunda bersama keputusan ESLint 9 / oxlint (v7 menambah aturan React Compiler dan memakai flat config).
-   **Uji browser React 19**: typeahead (`common/dataForm/Search*`, memakai `findDOMNode` hanya untuk class component), `react-nestable` (class component), peta Leaflet, chart, `SelectTreeOption` (antd + patch).
-   **Sass deprecation**: `@import`, `if()`, fungsi global di `src/asset/theme/`; hilang saat theme diport (tahap 6). Opsi `css.lightningcss.errorRecovery` di `vite.config.ts` juga dihapus setelah port.
-   **`package-lock.json` tidak di-commit** (`.gitignore`): versi dependency bisa berbeda antar mesin (mis. Sass 1.80 vs 1.108). Pertimbangkan meng-commit lock file.
-   **React Router v8**: butuh React ≥19.2.7 dan Node ≥22.22 di lokal maupun CI.

## Di Luar Repo

-   Push ke `origin` (menunggu izin).
-   Repo di organisasi `globalxtreme`, lalu perbarui URL sumber boilerplate di docs.
-   Catatan "pindah repo" di README repo lama.
-   Koordinasi host: React 19, `react-router` v7, `@module-federation/vite`, Bootstrap 6, dan kendali dark mode (`data-bs-theme` di `<html>` milik host).
-   Skill `design-system` adalah salinan dari repo `gxone-design-system` (masih Bootstrap 5); pembaruan ke Bootstrap 6 dilakukan di repo sumber.
