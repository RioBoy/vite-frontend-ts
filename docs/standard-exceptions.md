# Pengecualian Standar

Daftar kode yang **sengaja** tidak mengikuti standar karena kasus khusus project. Dibaca oleh checker (`npm run check:standard`) dan oleh Claude sebelum audit atau rewrite. Penjelasan aturan GX01–GX16 ada di [ai-assisted.md](ai-assisted.md) bagian Checker Standar.

## Aturan

-   Pengecualian **hanya** lewat file ini. Tidak ada komentar abaikan per baris di kode (sama seperti larangan `eslint-disable`).
-   Baris baru ditambahkan setelah disetujui user/lead, dengan alasan yang jelas dan tanggal persetujuan.
-   Cakupan sesempit mungkin: utamakan path file, bukan folder atau glob luas.
-   Jika kode yang dikecualikan sudah diperbaiki, hapus barisnya.
-   File ini milik project (tidak ditimpa saat sinkron dari boilerplate).

## Format

| Kolom     | Isi                                                                                                  |
| --------- | ---------------------------------------------------------------------------------------------------- |
| Kode      | Kode aturan checker, mis. `GX03`                                                                     |
| Path/glob | Path relatif root project. `*` = satu segmen, `**` = banyak segmen, akhiran `/` = seluruh isi folder |
| Alasan    | Kenapa kode ini tidak bisa atau tidak perlu mengikuti standar                                        |
| Disetujui | Tanggal (YYYY-MM-DD) dan siapa yang menyetujui                                                       |

Contoh: `| GX03 | src/component/general/Badge.tsx | Komponen dasar meneruskan otherStyle dari helper warna API | 2026-12-01 (lead FE) |`

## Daftar

| Kode   | Path/glob                                                        | Alasan                                                                                                       | Disetujui                                      |
| ------ | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| `GX03` | `src/common/misc/Custom*Chart.tsx`                               | Ukuran chart dari prop `widthChart`/`heightChart`                                                            | 2026-12-01 (review temuan checker boilerplate) |
| `GX03` | `src/common/misc/ModalPreviewFile.tsx`                           | `zIndex` dari prop; `transform` zoom/rotate dan `cursor` dari state                                          | 2026-12-01 (review temuan checker boilerplate) |
| `GX03` | `src/component/modal/ModalMiddle.tsx`                            | `zIndex` dari prop untuk modal bertumpuk                                                                     | 2026-12-01 (review temuan checker boilerplate) |
| `GX03` | `src/component/modal/ModalPreviewImage.tsx`                      | `zIndex` dari prop untuk modal bertumpuk                                                                     | 2026-12-01 (review temuan checker boilerplate) |
| `GX03` | `src/component/offCanvas/OffCanvasGeneral.tsx`                   | `zIndex` dan `width` dari prop                                                                               | 2026-12-01 (review temuan checker boilerplate) |
| `GX03` | `src/component/modal/ModalPreviewPDF.tsx`                        | Menggabungkan prop `style` dari pemanggil ke iframe                                                          | 2026-12-01 (review temuan checker boilerplate) |
| `GX03` | `src/component/card/CardNavTab.tsx`                              | Meneruskan `config.style` dari konfigurasi tab                                                               | 2026-12-01 (review temuan checker boilerplate) |
| `GX03` | `src/component/general/Badge.tsx`                                | Meneruskan `otherStyle`, jalur resmi warna badge dari API (helper `backgroundColorAndColor<Nama>`)           | 2026-12-01 (review temuan checker boilerplate) |
| `GX13` | `src/common/dataForm/Search*.tsx`                                | Typeahead memanggil API saat mencari; effect hanya menyelaraskan nilai awal, bukan fetch list                | 2026-12-01 (review temuan checker boilerplate) |
| `GX13` | `src/common/misc/OpenStreetMap.logic.tsx`                        | API geocoding dipanggil dari handler; effect untuk peta (recenter, resize)                                   | 2026-12-01 (review temuan checker boilerplate) |
| `GX15` | `src/page/example/openStreetMap/component/CardSearchAddress.tsx` | `<button class="list-group-item-action">` pola list-group Bootstrap untuk hasil pencarian, bukan tombol aksi | 2026-12-01 (review temuan checker boilerplate) |
| `GX15` | `src/page/example/test/component/TestTableData.tsx`              | `<p onClick>` hanya `stopPropagation` agar klik tidak memicu klik baris, bukan aksi                          | 2026-12-01 (review temuan checker boilerplate) |
