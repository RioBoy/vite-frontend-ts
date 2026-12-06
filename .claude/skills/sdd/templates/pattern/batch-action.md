# Pattern: batch-action

Pengguna memilih banyak data lalu menjalankan satu aksi (approve, generate, submit). Backend mengembalikan hasil sukses/gagal per item.

**Contoh nyata:** FOC Request batch approval, Batch Invoice Generator (customer).

Biasanya menumpang pattern `list-page` (pemilihan dilakukan di list). Isi spec list-page dulu, lalu tambahkan pertanyaan di bawah.

## Komponen Standar

| Kebutuhan          | Komponen / hook                                        | Rujukan                                                           |
| ------------------ | ------------------------------------------------------ | ----------------------------------------------------------------- |
| List + pilih baris | `useDataListHook` + `TableThemeLogic` + `FormCheckbox` | Pattern `list-page`                                               |
| Konfirmasi batch   | Modal fitur di atas `ModalMiddle` / `ModalConfirm`     | `.claude/skills/gx-coding/references/modal-offcanvas.md` bagian 1 |
| Modal hasil        | Modal fitur: daftar sukses dan gagal beserta alasan    | `.claude/skills/gx-coding/references/modal-offcanvas.md` bagian 1 |
| Salin data         | `ButtonWithActionCopyLogic` (`common/misc/`)           | `.claude/skills/gx-coding/references/catalog.md` bagian 10        |

Belum ada komponen batch generik di boilerplate. Contoh implementasi: `gxone-fe-customer-management` `page/focRequest/component/ModalConfirmFOCRequestBatch.tsx`.

## Pertanyaan Wajib

| No  | Pertanyaan                                                                                        | Spec bagian |
| --- | ------------------------------------------------------------------------------------------------- | ----------- |
| 1   | Data apa yang boleh dipilih (status, eligibility)? Yang tidak boleh: disembunyikan atau disabled? | 5, 7        |
| 2   | Ada batas jumlah item per batch?                                                                  | 7           |
| 3   | Pilih semua: hanya halaman aktif atau seluruh hasil filter?                                       | 5           |
| 4   | Isi modal konfirmasi: ringkasan, urutan item, field tambahan yang berlaku untuk semua item?       | 5, 6        |
| 5   | Bentuk response sukses/gagal per item? Alasan gagal dari field apa?                               | 8           |
| 6   | Isi modal hasil: urutan, aksi tambahan (mis. salin ID yang gagal)?                                | 5           |
| 7   | Setelah modal hasil ditutup: reload list, hapus item sukses, atau pertahankan pilihan yang gagal? | 5           |
| 8   | Aksi diproses langsung (sinkron) atau antre di backend (asinkron, perlu status/progress)?         | 7, 8        |

## Edge Case Khas

-   Submit batch ganda: tombol konfirmasi di-disable selama request berjalan.
-   Sebagian sukses, sebagian gagal: kedua kelompok harus terlihat jelas, gagal ditonjolkan.
-   Pilihan tidak di-reset setelah submit sehingga item sukses terpilih lagi.
-   Pilihan hilang saat pindah halaman pagination atau saat filter berubah: tentukan perilakunya.
-   Item yang statusnya berubah oleh user lain sebelum submit.
