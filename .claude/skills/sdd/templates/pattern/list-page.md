# Pattern: list-page

Halaman daftar data dengan filter, pagination, detail, dan aksi per baris. Pola yang paling sering dipakai.

**Contoh nyata:** Invoice, Billing Statement, Payment (billing); FOC Request, Blacklist Customer (customer); `page/example/test` (boilerplate, lihat `docs/specs/001-example-test/`).

## Komponen Standar

| Kebutuhan              | Komponen / hook                                                | Rujukan                                                               |
| ---------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------- |
| Data, search, paging   | `useDataListHook` (`hook/base/useDataList.hook.ts`)            | `.claude/skills/gx-coding/references/api-state-data-flow.md` bagian 2 |
| Filter                 | `AdvanceSearch` (`component/general/AdvanceSearch.tsx`)        | `.claude/skills/gx-coding/references/catalog.md` bagian 8             |
| Wadah                  | `CardListData` (`component/card/`)                             | `.claude/skills/gx-coding/references/catalog.md` bagian 4             |
| Mode card/table        | `useDualModeHook` (`hook/useDualMode.hook.ts`)                 | `.claude/skills/gx-coding/references/page.md` bagian 2                |
| Tabel                  | `TableThemeLogic` + `TablePartial` (`TblPointData`, ...)       | `.claude/skills/gx-coding/references/catalog.md` bagian 8             |
| Pagination             | `Pagination` + `configDefaultPagination` + `isShowPagination`  | `.claude/skills/gx-coding/references/page.md` bagian 2                |
| Detail                 | `OffCanvasGeneral` + `useDataDetailHook`                       | `.claude/skills/gx-coding/references/modal-offcanvas.md` bagian 2     |
| Hapus / konfirmasi     | `ConfirmRemoveListLogic`, `ModalConfirm`, `ModalConfirmRemove` | `.claude/skills/gx-coding/references/catalog.md` bagian 5, 8          |
| Dropdown filter status | Store Zustand (`store/use<Nama>.store.ts`)                     | `.claude/skills/gx-coding/references/api-state-data-flow.md` bagian 4 |

`ModalConfirmRemoveWithReason` (hapus/void dengan alasan) belum ada di boilerplate. Jika dibutuhkan, salin dari `gxone-fe-billing-management` dan catat di plan bagian 4.

## Pertanyaan Wajib

Jawab di spec bagian yang disebut.

| No  | Pertanyaan                                                                                                                                                   | Spec bagian |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 1   | Tampilan card, table, atau keduanya? Jika keduanya, default yang mana?                                                                                       | 4           |
| 2   | Kolom tabel / field card apa saja? Ada perbedaan isi antar mode (mis. batas jumlah item)?                                                                    | 4           |
| 3   | Field filter utama dan filter lanjutan (advance)? Nilai default (mis. 1 bulan terakhir)?                                                                     | 4           |
| 4   | Sumber dropdown filter: store yang sudah ada, store baru, atau API langsung?                                                                                 | 4, 8        |
| 5   | Detail dibuka di off-canvas dengan API detail, atau cukup data dari baris list?                                                                              | 4, 8        |
| 6   | Aksi per baris dan syarat tampilnya (status, permission, role)?                                                                                              | 5           |
| 7   | Setelah aksi: ubah baris dari hasil API (default), atau ada data turunan backend yang perlu diambil ulang?                                                   | 5           |
| 8   | Hapus/void/cancel: cukup konfirmasi, atau wajib alasan (`reasonId` + `reasonNote`)?                                                                          | 5, 6        |
| 9   | Ada tombol tambah? Mengarah ke halaman form (`form-page`) atau modal/off-canvas?                                                                             | 5           |
| 10  | Limit per halaman dan urutan default?                                                                                                                        | 8           |
| 11  | API list menerima `search` dan `page` (cek API doc/Postman)? Jika tidak, param dibuang                                                                       | 8           |
| 12  | Data aktivitas (`<aksi>By`/`<aksi>At`: created, updated, approved, ...) dan nama orang (user/karyawan) ditampilkan dalam bentuk apa? Default `AvatarInTable` | 4           |

Jika jawaban nomor 11 "tidak", ikuti `.claude/skills/gx-coding/references/api-state-data-flow.md` bagian "API tanpa search / page": buang `search`/`page` di `urlAPI` dan jangan pasang pagination.

## Edge Case Khas

-   Filter ter-reset atau tidak saat search di-clear (`__actionClear`).
-   Mengganti filter tidak memicu request; request hanya lewat tombol Search (`.claude/skills/gx-coding/references/api-state-data-flow.md` bagian "Kapan request dikirim").
-   Baris yang tidak lagi cocok dengan filter status setelah aksi harus hilang dari list.
-   Nilai kosong ditampilkan `-`.
-   Tombol aksi di baris yang sedang diproses di-disable untuk mencegah klik ganda.
-   Aksi yang API-nya belum siap: handler kosong dengan komentar, bukan menebak response.

## Bentuk Tabel Aksi di Spec

| Aksi   | Tampil jika                                  | Hasil                                  | Efek ke list |
| ------ | -------------------------------------------- | -------------------------------------- | ------------ |
| Detail | selalu                                       | Off-canvas detail                      | tidak ada    |
| Edit   | status bukan Draft/Void, permission `update` | Ke halaman edit                        | -            |
| Void   | belum di-void, permission `delete`           | Modal konfirmasi + alasan → API delete | update baris |
