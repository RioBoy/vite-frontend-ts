# Spec: Example Test (Lead Manage)

| Meta           |                                     |
| -------------- | ----------------------------------- |
| No / Scope     | `001` / `example-test`              |
| Branch         | `feature/example-test`              |
| Pattern        | `list-page`                         |
| Status         | Done                                |
| Visibility     | Active                              |
| Fitur terkait  | Tidak ada                           |
| Sinkron dengan | Tidak ada (data dari service sales) |
| Dibuat         | 2026-11-19                          |

> **Contoh spec yang ditulis mundur** dari `src/page/example/test/`. Isinya menggambarkan kode yang ada sekarang, termasuk bagian yang belum selesai, supaya terlihat pemetaan spec → plan → kode. Hapus folder ini bersama `page/example/` saat inisialisasi jika user memilih menghapus contoh.

## 1. Latar Belakang dan Tujuan

Boilerplate butuh satu halaman acuan untuk pola list yang paling sering dipakai: pencarian, filter tanggal/cabang/status, tabel, dan pagination. Data diambil dari daftar lead di service sales karena API-nya tersedia dan field-nya cukup beragam (badge status, catatan, kontak, link).

## 2. User Story

-   Sebagai **developer baru**, saya ingin **melihat contoh halaman list yang lengkap dan berjalan**, supaya **bisa menyalin polanya untuk fitur baru**.
-   Sebagai **sales**, saya ingin **mencari lead berdasarkan tanggal, cabang, dan status**, supaya **bisa memantau lead yang sedang berjalan**.

## 3. Entry Point dan Akses

| Item         | Nilai                                     |
| ------------ | ----------------------------------------- |
| URL          | `/<service>/example/test`                 |
| Menu sidebar | Example > Test                            |
| Judul navbar | Test                                      |
| Permission   | Belum dicek (`isCheckPermission={false}`) |
| Role khusus  | Tidak ada                                 |

## 4. Tampilan dan State

| State           | Tampilan                               |
| --------------- | -------------------------------------- |
| Loading         | Loading bawaan tabel                   |
| Data kosong     | Empty state bawaan tabel               |
| Error API       | Toast otomatis dari `service/api`      |
| Tidak ada akses | Tidak berlaku (permission belum dicek) |

Judul card: **Lead Manage**. Hanya mode tabel (tidak ada mode card).

### Filter

| Filter          | Jenis             | Default                                                                                                         |
| --------------- | ----------------- | --------------------------------------------------------------------------------------------------------------- |
| Teks pencarian  | Input teks        | Kosong                                                                                                          |
| Rentang tanggal | Date range        | 1 bulan terakhir s.d. hari ini, maksimal 6 bulan                                                                |
| Cabang          | Multi select      | Kosong (`companyOfficeIds`)                                                                                     |
| Status lead     | Multi select      | Kosong (`leadStatusIds`), opsi dari daftar status lead                                                          |
| Filter lanjutan | Tidak ditampilkan | Field tersedia di payload (probability, type, channel, media, source, duplicate) tetapi tombolnya disembunyikan |

Pencarian sebelumnya dipulihkan saat kembali ke halaman ini.

### Kolom tabel

| Kolom                        | Isi                                                                                                                                      |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| # Lead                       | Nama, badge **Duplicate** jika duplikat, tombol salin, alamat, nomor lead (`#<number>`), cabang, dibuat oleh + waktu                     |
| Primary Contact & Other Info | Email, nomor telepon (kode + nomor), General Notes                                                                                       |
| Main Info                    | Service Location (hanya jika lead **Converted**, berupa link), Probability + catatan, Status + catatan, masing-masing dengan badge warna |
| Source Info                  | Type, Channel, Media, Source                                                                                                             |
| Assigned To                  | Nama sales representative; jika belum ada dan lead belum Converted → link "Add Assignee"                                                 |
| (aksi)                       | Tombol hapus dan edit                                                                                                                    |

## 5. Aksi

| Aksi                    | Tampil jika                             | Hasil                        | Efek ke list |
| ----------------------- | --------------------------------------- | ---------------------------- | ------------ |
| Salin data lead         | selalu                                  | Data tersalin ke clipboard   | tidak ada    |
| Buka service location   | lead Converted dan ada service location | Tab baru ke halaman customer | tidak ada    |
| Edit probability/status | lead belum Converted                    | **Belum diimplementasikan**  | -            |
| Add/Edit assignee       | lead belum Converted                    | **Belum diimplementasikan**  | -            |
| Hapus                   | lead belum Converted                    | **Belum diimplementasikan**  | -            |
| Edit                    | lead belum Converted                    | **Belum diimplementasikan**  | -            |

## 6. Form

Tidak ada.

## 7. Aturan Bisnis

| No  | Aturan                                                                                   | Contoh                               |
| --- | ---------------------------------------------------------------------------------------- | ------------------------------------ |
| 1   | Lead dianggap **Converted** jika nama probability = `converted` (tidak peka huruf besar) | `Converted`, `CONVERTED` → Converted |
| 2   | Lead Converted tidak bisa diedit, dihapus, atau di-assign ulang                          | Kolom aksi kosong                    |
| 3   | Warna badge probability/status ditentukan dari `labelColor` response                     | `status-green-500` → hijau           |

## 8. Kontrak API

| Endpoint                            | Method | Request                                                                                                     | Response penting                     | Status |
| ----------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------- | ------------------------------------ | ------ |
| `{SALES}/leads`                     | GET    | `search`, `fromDate`, `toDate`, `companyOfficeIds`, `leadStatusIds`, filter lanjutan, `limit` (100), `page` | List lead + pagination (`totalPage`) | Ready  |
| `{SALES}/components/leads/statuses` | GET    | -                                                                                                           | Daftar status lead (`id`, `name`)    | Ready  |

## 9. Edge Case

-   [x] Nilai kosong ditampilkan `-`: semua field teks dan nama relasi.
-   [x] Klik "Add Assignee" / ikon edit assignee tidak memicu klik baris (`stopPropagation`).
-   [ ] Submit ganda: tidak berlaku (belum ada aksi yang memanggil API).
-   [ ] Link service location: variabel `VITE_LINK_REDIRECT_CUSTOMER` belum terdaftar di `.env` dan `env.config.ts` (lihat Pertanyaan Terbuka).

## 10. Acceptance Criteria

-   [x] **AC1** — Given halaman dibuka, When data dimuat, Then tabel menampilkan lead dalam rentang 1 bulan terakhir.
-   [x] **AC2** — Given user memilih status lead, When pencarian dijalankan, Then hanya lead dengan status tersebut yang tampil.
-   [x] **AC3** — Given lead Converted, When baris ditampilkan, Then link service location tampil dan tombol hapus/edit tidak tampil.
-   [x] **AC4** — Given hasil lebih dari satu halaman, When pagination diklik, Then halaman berikutnya dimuat.
-   [x] **AC5** — Given user pindah halaman lalu kembali, When halaman dibuka lagi, Then filter sebelumnya dipulihkan.

## 11. Di Luar Scope

-   Form tambah/edit lead.
-   Mode card.
-   Pengecekan permission.

## 12. Pertanyaan Terbuka

-   [ ] Aksi edit probability/status, assignee, hapus, dan edit: diimplementasikan sebagai contoh `ModalWithActionFormCRUDLogic`, atau dibiarkan sebagai placeholder? → **Jawaban:** -
-   [ ] `VITE_LINK_REDIRECT_CUSTOMER` dibaca langsung dari `import.meta.env` di komponen (melanggar aturan env di constitution). Dipindah ke `env.config.ts` atau dibiarkan sebagai contoh lama? → **Jawaban:** -

## 13. Decision Log

| Tanggal    | Keputusan                                                                                                                                                                               | Alasan                                                                          | Sumber                                               |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------- |
| 2026-11-19 | Spec ditulis mundur dari kode yang sudah ada                                                                                                                                            | Contoh pemetaan spec ↔ kode untuk SDD                                          | user                                                 |
| 2026-11-19 | Tombol filter lanjutan disembunyikan (`isAdvance={false}`)                                                                                                                              | Mengikuti kode saat ini                                                         | kode                                                 |
| 2026-12-01 | `VITE_LINK_REDIRECT_CUSTOMER` dibaca lewat `LINK_REDIRECT_CUSTOMER` di `env.config.ts`, tanpa didaftarkan di `.env*` (menjawab Pertanyaan Terbuka no. 2); lebar kolom tabel lewat class | Temuan checker standar GX03/GX04; halaman contoh bisa dihapus saat inisialisasi | user, [change](change/2026-12-01-checker-standar.md) |
