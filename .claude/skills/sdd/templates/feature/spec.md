# Spec: <Nama Fitur>

| Meta           |                                                                                                          |
| -------------- | -------------------------------------------------------------------------------------------------------- |
| No / Scope     | `NNN` / `<scope>`                                                                                        |
| Branch         | `feature/<scope>`                                                                                        |
| Pattern        | `list-page` / `form-page` / `setting-tab-crud` / `batch-action` / `coming-soon`                          |
| Status         | Draft                                                                                                    |
| Visibility     | Active                                                                                                   |
| Fitur terkait  | <!-- mis. 002-invoice (dipakai sebagai alasan void) -->                                                  |
| Sinkron dengan | <!-- mis. gxone-fe-customer-management tool invoice; kosongkan jika tidak ada -->                        |
| General spec   | <!-- mis. `docs/general-specs/<service>-general-spec.md` bagian 3.2; "Belum ada" jika belum tersedia --> |
| Dibuat         | YYYY-MM-DD                                                                                               |

> Spec menjawab **apa** dan **kenapa**. Jangan menulis nama file kode di sini; itu bagian `plan.md`.
> Baca bagian terkait di general spec lebih dulu. Jika berbeda, laporkan ke user, jangan menyesuaikan diam-diam (`docs/general-specs/README.md`).
> Isi pertanyaan wajib dari pattern terpilih (`.claude/skills/sdd/templates/pattern/<pattern>.md`). Hapus bagian yang tidak relevan dan tulis "Tidak ada" jika memang kosong.

## 1. Latar Belakang dan Tujuan

<!-- Masalah apa, siapa yang butuh, hasil yang diharapkan. -->

## 2. User Story

-   Sebagai **<role>**, saya ingin **<aksi>**, supaya **<manfaat>**.

## 3. Entry Point dan Akses

| Item         | Nilai                                                  |
| ------------ | ------------------------------------------------------ |
| URL          | `/<service>/<path>`                                    |
| Menu sidebar | <!-- Menu > Sub menu, atau "tidak ada" -->             |
| Judul navbar |                                                        |
| Permission   | <!-- view/create/update/delete, atau "belum dicek" --> |
| Role khusus  | <!-- mis. hanya Finance yang boleh approve -->         |

## 4. Tampilan dan State

| State           | Tampilan                                                 |
| --------------- | -------------------------------------------------------- |
| Loading         |                                                          |
| Data kosong     |                                                          |
| Error API       | Toast otomatis dari `service/api` (kecuali ditulis lain) |
| Tidak ada akses | Halaman 403                                              |

### Data yang ditampilkan

<!-- Kolom tabel / field card / isi detail. Tulis per mode jika ada card dan table. -->

| Label | Sumber data (field response) | Format | Catatan |
| ----- | ---------------------------- | ------ | ------- |
|       |                              |        |         |

## 5. Aksi

| Aksi | Tampil jika (status / permission / role) | Hasil | Efek ke list/halaman                            |
| ---- | ---------------------------------------- | ----- | ----------------------------------------------- |
|      |                                          |       | reload / hapus baris / update baris / tidak ada |

## 6. Form

<!-- Hapus jika fitur tidak punya form. -->

| Field | Komponen | Wajib | Validasi | Default | Disabled jika |
| ----- | -------- | ----- | -------- | ------- | ------------- |
|       |          |       |          |         |               |

## 7. Aturan Bisnis

<!-- Perhitungan, syarat status, pilihan yang saling eksklusif. Sertakan contoh angka untuk setiap perhitungan. Backend tetap sumber kebenaran nominal akhir. -->

| No  | Aturan | Contoh |
| --- | ------ | ------ |
| 1   |        |        |

## 8. Kontrak API

| Endpoint | Method | Request (query/body) | Search / Pagination | Response penting | Status                 |
| -------- | ------ | -------------------- | ------------------- | ---------------- | ---------------------- |
|          |        |                      | Ya / Tidak / -      |                  | Ready / Mock / Pending |

<!-- Pending: handler dibuat kosong atau di-comment dengan catatan, jangan menebak bentuk response. -->
<!-- Search / Pagination: isi dari API doc/Postman untuk endpoint list (GET). "Tidak" jika param `search`/`page` tidak disebut; kode membuang param itu sebelum request (lihat `.claude/skills/gx-coding/references/api-state-data-flow.md` bagian "API tanpa search / page"). Isi `-` untuk endpoint non-list. -->

## 9. Edge Case

Centang yang relevan dan tulis perilaku yang diharapkan.

-   [ ] Submit ganda (klik berkali-kali / koneksi lambat):
-   [ ] Filter atau input tanggal ter-reset saat field lain berubah:
-   [ ] Data di list tidak lagi cocok dengan filter setelah aksi:
-   [ ] Nilai kosong ditampilkan `-`:
-   [ ] Modal/off-canvas bertumpuk (z-index, modal di atas off-canvas):
-   [ ] Form dibuka ulang membawa nilai lama:
-   [ ] Data referensi (store) perlu di-reload setelah aksi:
-   [ ] Lainnya:

## 10. Acceptance Criteria

-   [ ] **AC1** — Given <kondisi>, When <aksi>, Then <hasil>.
-   [ ] **AC2** —

## 11. Di Luar Scope

-

## 12. Pertanyaan Terbuka

-   [ ] <!-- pertanyaan --> → **Jawaban:** <!-- diisi setelah dijawab user -->

## 13. Decision Log

| Tanggal | Keputusan | Alasan | Sumber (user / meeting / review) |
| ------- | --------- | ------ | -------------------------------- |
|         |           |        |                                  |
