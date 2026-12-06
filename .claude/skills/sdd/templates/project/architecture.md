# Architecture: GX ONE - Service <Nama Tampilan>

| Meta       |             |
| ---------- | ----------- |
| Service    | `<service>` |
| Status     | Draft       |
| Diperbarui | YYYY-MM-DD  |

Detail struktur kode ada di `docs/`. Dokumen ini hanya mencatat nilai yang **khusus untuk service ini**.

## 1. Identitas Service

| Item                        | Nilai                                                  | Lokasi                                                                  |
| --------------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------- |
| Nama service                | `<service>`                                            | -                                                                       |
| Nama package                | `gxone-fe-<service>`                                   | `package.json` (varian `mfe`: juga nama federation di `vite.config.ts`) |
| `VITE_ROUTE_APP`            | kosong (standalone) / `/<service>` (`mfe`)             | `.env*`                                                                 |
| `VITE_STYLE_THEME_MODE`     | `<service>`                                            | `.env*`                                                                 |
| Wrapper tema SCSS           | `.<service>`                                           | `asset/theme/theme-config.scss`                                         |
| Domain development          | `https://<service>.gxone.globalxtreme-dev.net`         | `.env.development`                                                      |
| Domain staging              | `https://<service>.staging.gxone.globalxtreme-dev.net` | `.env.staging`                                                          |
| Port dev                    | `7000`                                                 | `package.json` script `dev`                                             |
| Judul halaman (`titlePage`) | `<Nama Tampilan>`                                      | `App.tsx`                                                               |

## 2. Backend yang Dipakai

Langkah menambah base API: `docs/README.md` bagian Environment.

| Service backend | Variabel env           | Konstanta `env.config.ts` | Folder `service/api/` | Status  |
| --------------- | ---------------------- | ------------------------- | --------------------- | ------- |
| <service>       | `VITE_BASE_API_<NAMA>` | `BASE_API_<NAMA>`         | `<service>/`          | Pending |

Status: `Ready` (endpoint dan URL tersedia), `Pending` (belum ada URL), `Mock` (sementara pakai data dummy).

## 3. Role dan Permission

Langkah aktivasi: `.claude/skills/gx-coding/references/page.md` bagian 1e (Permission).

| Item                                        | Nilai / Status |
| ------------------------------------------- | -------------- |
| API role & permission                       |                |
| `config/access.config.ts`                   | Belum dibuat   |
| `_getAccess` di `GlobalPrivate.context.tsx` | Belum aktif    |

| Key permission (`accessPermissions`) | view | create | update | delete | Dipakai di |
| ------------------------------------ | ---- | ------ | ------ | ------ | ---------- |
|                                      |      |        |        |        |            |

## 4. Menu Sidebar

Urutan menu di `component/layout/_menu/Main.menu.tsx`.

| Urutan | Menu | Sub menu | Path | Permission |
| ------ | ---- | -------- | ---- | ---------- |
|        |      |          |      |            |

## 5. Store Data Referensi

Store Zustand untuk dropdown yang dipakai lebih dari satu fitur.

| Store | API | Dipakai di fitur |
| ----- | --- | ---------------- |
|       |     |                  |

## 6. Keputusan Arsitektur

| Tanggal | Keputusan | Alasan |
| ------- | --------- | ------ |
|         |           |        |
