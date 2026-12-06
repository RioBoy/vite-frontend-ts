# Pattern: form-page

Halaman tambah/edit dengan form panjang, beberapa section, dan sering ada perhitungan ringkasan.

**Contoh nyata:** Invoice Add/Edit/Edit Draft, Billing Statement Add (billing); Activation, tool Invoice (customer).

## Komponen Standar

| Kebutuhan                  | Komponen / hook                                                               | Rujukan                                                               |
| -------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| State form                 | `useNestedFormHook` (`hook/base/useNestedForm.hook.ts`)                       | `.claude/skills/gx-coding/references/api-state-data-flow.md` bagian 2 |
| Input                      | `component/form/*` (`FormInput`, `FormSelectOption`, ...) + `WrapFormContext` | `.claude/skills/gx-coding/references/catalog.md` bagian 0, 1          |
| Input dari API/store       | `common/dataForm/*` (`Search<Nama>`, `SelectOption<Nama>`)                    | `.claude/skills/gx-coding/references/catalog.md` bagian 2             |
| Berbagi state ke section   | `WrapBuildContext` (`context/Build.context.tsx`)                              | `.claude/skills/gx-coding/references/api-state-data-flow.md` bagian 5 |
| Layout penuh               | `hideSidebar` / `showSidebar` (`helper/base/actionSidebar.helper.ts`)         | -                                                                     |
| Tombol simpan              | `FooterSubmit` (`component/general/FooterSubmit.tsx`)                         | `.claude/skills/gx-coding/references/catalog.md` bagian 3             |
| Default dan mapper payload | `page/<fitur>/param/<fitur>.param.ts`                                         | `.claude/skills/gx-coding/references/api-state-data-flow.md` bagian 7 |
| Logika form / ringkasan    | `page/<fitur>/hook/use<Fitur>Form.hook.ts`, `use<Fitur>Summary.hook.ts`       | -                                                                     |

Mapper di `param/` dipisah tiga arah: **form request → payload** (submit), **detail → form request** (edit), **default** (add). Pola ini dipakai di billing `page/invoice/param/invoice.param.ts`.

## Pertanyaan Wajib

| No  | Pertanyaan                                                                                   | Spec bagian |
| --- | -------------------------------------------------------------------------------------------- | ----------- |
| 1   | Mode apa saja: add, edit, edit draft, atau void lalu buat ulang?                             | 3, 5        |
| 2   | Form di halaman sendiri, modal, atau off-canvas? Sidebar disembunyikan?                      | 3           |
| 3   | Section apa saja dan urutannya? Field mana yang disabled sampai syarat terpenuhi?            | 6           |
| 4   | Tabel field lengkap: komponen, wajib, validasi, default, disabled jika                       | 6           |
| 5   | Pilihan yang saling eksklusif atau saling bergantung?                                        | 7           |
| 6   | Perhitungan apa saja (pajak, diskon flat/persen, pembulatan, prorate)? Sertakan contoh angka | 7           |
| 7   | Preview atau konfirmasi sebelum submit?                                                      | 5           |
| 8   | Simpan sebagai draft? Apa bedanya dengan submit?                                             | 5, 7        |
| 9   | Setelah submit: kembali ke list, tetap di form, atau buka detail?                            | 5           |
| 10  | Logika ini juga ada di service lain dan harus sinkron?                                       | Meta        |

## Edge Case Khas

-   Submit ganda: tombol di-disable selama request berjalan.
-   Input tanggal ter-reset saat field lain berubah.
-   `min-date` (mis. due date tidak boleh sebelum billing date).
-   Form di-reset dengan `cloneDeep(<defaultPayload>)` supaya default tidak termutasi.
-   Edit: data detail belum selesai dimuat saat form dirender.
-   Pembulatan frontend berbeda dengan backend: tampilkan sebagai preview, nominal akhir dari backend.
-   Sidebar dikembalikan (`showSidebar`) saat keluar halaman, termasuk lewat tombol back browser.

## Bentuk Aturan Bisnis di Spec

| No  | Aturan                               | Contoh                                             |
| --- | ------------------------------------ | -------------------------------------------------- |
| 1   | PPN 11% dari DPP, DPP = harga / 1.11 | Harga 111.000 → DPP 100.000, PPN 11.000            |
| 2   | Diskon persen dihitung sebelum pajak | Subtotal 200.000, diskon 10% → 180.000 sebelum PPN |
