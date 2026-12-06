# Change: Perbaikan Temuan Checker Standar

| Meta    |                                       |
| ------- | ------------------------------------- |
| Fitur   | `001-example-test`                    |
| Tanggal | 2026-12-01                            |
| Sumber  | Review (checker `check-standard.mjs`) |
| Status  | Done                                  |

## 1. Latar Belakang

Checker standar pertama kali dijalankan di boilerplate. Halaman contoh ini punya tiga temuan: GX04 (`import.meta.env` dibaca langsung di komponen, sekaligus Pertanyaan Terbuka no. 2 di spec), GX03 (lebar kolom `<td>` lewat inline style), dan GX15 (`<p onClick>`). User menyetujui perbaikan GX03/GX04 dan pengecualian GX15.

## 2. Sebelum dan Sesudah

| Aspek                  | Sebelum                                                          | Sesudah                                                                                                                             |
| ---------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Link service location  | `import.meta.env.VITE_LINK_REDIRECT_CUSTOMER` di `TestTableData` | `LINK_REDIRECT_CUSTOMER` dari `config/env.config.ts`. Variabel **tidak** didaftarkan di `.env*` karena hanya dipakai halaman contoh |
| Lebar kolom            | `style={{ width: 250 }}`, `style={{ width: 80 }}`                | Class `table-col-width-250`, `table-col-width-80` di `theme-config.scss`                                                            |
| `<p onClick>` assignee | Hanya `stopPropagation`                                          | Tidak diubah; dicatat di `docs/standard-exceptions.md` (GX15)                                                                       |

## 3. Acceptance Criteria

-   [ ] **AC1** — Given tabel lead ditampilkan, When kolom dirender, Then lebar kolom sama seperti sebelumnya (250px dan 80px). _(cek manual di browser)_
-   [x] **AC2** — Given lead Converted ditampilkan, When link service location dirender, Then nilainya sama seperti sebelum change (env tetap tidak didaftarkan).
-   [x] **AC3** — `npm run check:standard -- --path src/page/example` tanpa error.

Konstanta di `env.config.ts` diberi komentar "hanya untuk page/example" dan ikut dihapus saat folder contoh dihapus saat inisialisasi (`bootstrap.md` bagian 3).

## 4. File Terdampak

| File (relatif `src/`)                           | Perubahan                                         |
| ----------------------------------------------- | ------------------------------------------------- |
| `page/example/test/component/TestTableData.tsx` | Impor `LINK_REDIRECT_CUSTOMER`, class lebar kolom |
| `config/env.config.ts`                          | Konstanta `LINK_REDIRECT_CUSTOMER`                |
| `asset/theme/theme-config.scss`                 | Class `table-col-width-*`                         |

Dampak komponen shared: tidak ada (class baru, tidak mengubah class yang sudah ada).

## 5. Tasks

-   [x] **C1** — Pindahkan pembacaan env ke `env.config.ts` (tanpa menambah variabel di `.env*`)
-   [x] **C2** — Ganti inline style lebar kolom dengan class
-   [x] **C3** — `npx tsc -p tsconfig.app.json --noEmit`, `npm run build`, dan `npm run check:standard` lulus
-   [x] **C4** — Catat keputusan di Decision Log `spec.md`
-   [x] **C5** — Cek pemicu dokumen domain: tidak ada (bukan fitur besar)

## 6. Pertanyaan Terbuka

Tidak ada.
