# Plan: Example Test (Lead Manage)

| Meta       |                        |
| ---------- | ---------------------- |
| No / Scope | `001` / `example-test` |
| Spec       | [spec.md](spec.md)     |
| Status     | Done                   |
| Dibuat     | 2026-11-19             |

> Path relatif terhadap `src/`. Plan ini ditulis mundur dari kode yang ada.

## 1. Ringkasan Pendekatan

Pattern `list-page` mode tabel saja. `ExampleTest.page` memanggil `useDataListHook` dengan `apiLead.list` dan default search gabungan (`testMainSearch` + `testAdvanceSearch`). Filter memakai `AdvanceSearch` dengan opsi status dari `useLeadStatusStore`. Baris tabel dirender oleh `TestTableData` di dalam `TableThemeLogic`. Pagination tampil jika `isShowPagination` benar.

Alur render: `ExampleTest.page` → `CardListData` → `AdvanceSearch` + `TestTableData` + `Pagination`.

## 2. File Map

| Layer     | File                                            | Baru/Ubah | Isi                                                                                                             |
| --------- | ----------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------- |
| Type      | `page/example/test/type/test.type.ts`           | baru      | `TestMainSearchType`, `TestAdvanceSearchType`, `TestTableDataProps`, `LeadResponseType`                         |
| Param     | `page/example/test/param/test.param.ts`         | baru      | `testMainSearch` (tanggal 1 bulan, cabang, status), `testAdvanceSearch` (filter lanjutan, `limit: 100`)         |
| Config    | `config/test.config.ts`                         | baru      | Label probability/status, `leadStatusStyle`, `leadStatusProbability`, `IS_CONVERTED_LEAD`, `combinePhoneNumber` |
| Endpoint  | `service/api/sales/_sales.endPoint.ts`          | baru      | `SrvLead`, `SrvLeadStatus`                                                                                      |
| API       | `service/api/sales/lead.api.ts`                 | baru      | `apiLead` (CRUD), `listLeadStatus`                                                                              |
| Store     | `store/sales/useLeadStatus.store.ts`            | baru      | Daftar status lead untuk filter                                                                                 |
| Component | `page/example/test/component/TestTableData.tsx` | baru      | Tabel lead                                                                                                      |
| Page      | `page/example/test/ExampleTest.page.tsx`        | baru      | Halaman list                                                                                                    |
| Path      | `path/example.path.ts`                          | baru      | `examplePath.test = objectPathMenu('example/test')`                                                             |
| Route     | `App.tsx`                                       | ubah      | `ExampleTestPage` lazy + `SuspenseLayout titleNavbar="Test" isCheckPermission={false}`                          |
| Menu      | `component/layout/_menu/Main.menu.tsx`          | ubah      | Menu Example > Test                                                                                             |
| Env       | `config/env.config.ts`                          | -         | Memakai `BASE_API_SALES_MANAGEMENT` yang sudah ada                                                              |

## 3. Komponen yang Dipakai Ulang

| Kebutuhan di spec | Komponen yang ada                                                                     |
| ----------------- | ------------------------------------------------------------------------------------- |
| Wadah list        | `CardListData`                                                                        |
| Filter            | `AdvanceSearch` (`isUsePrevState`, `isAdvance={false}`, `statusName="leadStatusIds"`) |
| Tabel             | `TableThemeLogic`, `TblLineFirst`, `TblLineSecond`, `TblPointData`                    |
| Badge Duplicate   | `BadgeStatusGeneral`                                                                  |
| Salin data        | `ButtonWithActionCopyLogic`                                                           |
| Catatan           | `CardNotes`                                                                           |
| Pembuat + waktu   | `AvatarInTable` + `convertDateWithTimeISO8601`                                        |
| Tombol hapus/edit | `BtnCircleRemove`, `BtnCircleEdit`                                                    |
| Pagination        | `Pagination` + `configDefaultPagination(__pagination, 'totalPage')`                   |

## 4. Komponen Baru

| Komponen        | Lokasi                         | Alasan                                       |
| --------------- | ------------------------------ | -------------------------------------------- |
| `TestTableData` | `page/example/test/component/` | Isi tabel khusus lead, hanya dipakai di sini |

## 5. Data dan State

| Data               | Sumber           | Disimpan di                        | Kapan di-reload                |
| ------------------ | ---------------- | ---------------------------------- | ------------------------------ |
| List lead          | `apiLead.list`   | `useDataListHook`                  | Saat filter/pagination berubah |
| Status lead        | `listLeadStatus` | `useLeadStatusStore`               | Sekali (di-cache store)        |
| Pencarian terakhir | location state   | `AdvanceSearch` (`isUsePrevState`) | Saat kembali ke halaman        |

## 6. Mapping Aturan Bisnis

| Aturan (spec bagian 7)         | Diimplementasikan di    | Fungsi / data                                 |
| ------------------------------ | ----------------------- | --------------------------------------------- |
| 1. Deteksi Converted           | `config/test.config.ts` | `IS_CONVERTED_LEAD(name)`                     |
| 2. Converted tidak bisa diubah | `TestTableData.tsx`     | Kondisi `!IS_CONVERTED_LEAD(...)` pada tombol |
| 3. Warna badge                 | `config/test.config.ts` | `leadStatusStyle`, `leadStatusProbability`    |

## 7. Dampak Komponen Shared

Tidak ada. Semua komponen shared dipakai tanpa perubahan.

## 8. Dokumentasi yang Perlu Diperbarui

-   [x] `docs/README.md` (halaman bawaan, contoh acuan page list)
-   [x] `.claude/skills/gx-coding/references/catalog.md` (`AdvanceSearch` merujuk ke halaman ini)

## 9. Risiko dan Catatan

-   `TestTableData` membaca `import.meta.env.VITE_LINK_REDIRECT_CUSTOMER` langsung dan variabel itu belum ada di `.env*`. Link service location akan mengarah ke `undefined<uuid>` sampai diperbaiki (lihat spec Pertanyaan Terbuka).
-   `TestTableDataProps.list` bertipe `any`. Untuk fitur baru, pakai tipe response (`LeadResponseType[]`).
