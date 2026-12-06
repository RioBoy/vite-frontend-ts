# Pattern: setting-tab-crud

Master data atau konfigurasi kecil yang dikelola dalam tab di satu halaman Setting.

**Contoh nyata:** Setting General dengan tab Configuration, Reason, Status (billing); `setting/{general, customer, serviceLocation, blocking}` (customer).

## Komponen Standar

| Kebutuhan                | Komponen / hook                                                        | Rujukan                                                               |
| ------------------------ | ---------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Definisi tab             | `objectTab` / `objectTabContent` (`config/objectNavTab.config.ts`)     | `.claude/skills/gx-coding/references/tab.md`                          |
| Navigasi tab             | `CardNavTab` (`component/card/`)                                       | `.claude/skills/gx-coding/references/tab.md`                          |
| Isi tab                  | `page/setting/<grup>/container/Setting<Grup>Tab<Nama>.tsx`             | `.claude/skills/gx-coding/references/tab.md`                          |
| Judul halaman            | `PageTitle` + `CardNavTab` langsung (tanpa `CardListData`)             | `.claude/skills/gx-coding/references/tab.md`                          |
| List                     | `useDataListHook` + `TableThemeLogic`, tabel langsung di file tab      | `.claude/skills/gx-coding/references/tab.md`                          |
| Search/filter tab        | `AdvanceSearch` + `baseContent` berisi `common/dataForm/*` `isUseHook` | `.claude/skills/gx-coding/references/tab.md`                          |
| Form tambah/edit         | `ModalWithActionFormCRUDLogic` atau `OffCanvasWithActionFormCRUDLogic` | `.claude/skills/gx-coding/references/modal-offcanvas.md` bagian 1d    |
| State form CRUD          | `useCRUDModalRequest` (`hook/useCRUDModalRequest.hook.ts`)             | -                                                                     |
| Hapus                    | `ConfirmRemoveListLogic`                                               | `.claude/skills/gx-coding/references/catalog.md` bagian 8             |
| Dipakai sebagai dropdown | Store Zustand                                                          | `.claude/skills/gx-coding/references/api-state-data-flow.md` bagian 4 |

Key dan `id` tab ditulis literal di JSX, tidak dibuat konstanta di `config/`. Jarak isi tab diatur dari header dan `AdvanceSearch`, bukan `classNameTabContent`. Detail di `.claude/skills/gx-coding/references/tab.md`, bagian awal dan "Isi tab".

## Pertanyaan Wajib

| No  | Pertanyaan                                                                                                                                                   | Spec bagian |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 1   | Tab ini masuk ke halaman setting yang sudah ada atau perlu halaman setting baru?                                                                             | 3           |
| 2   | Aksi yang diizinkan: list saja, update saja, atau CRUD penuh?                                                                                                | 5           |
| 3   | Form dibuka di modal atau off-canvas?                                                                                                                        | 5           |
| 4   | Field form dan validasinya (biasanya sedikit: nama, kode, aktif/nonaktif)                                                                                    | 6           |
| 5   | Data ini dipakai di fitur mana sebagai dropdown/acuan?                                                                                                       | 1, Meta     |
| 6   | Perlu store Zustand? Store mana yang harus di-reload setelah data berubah?                                                                                   | 8           |
| 7   | Boleh menghapus data yang sudah dipakai fitur lain? Atau hanya dinonaktifkan?                                                                                | 7           |
| 8   | API list menerima `search` dan `page` (cek API doc/Postman)? Biasanya tidak                                                                                  | 8           |
| 9   | Tab punya search/filter? Field apa saja, dan sumber dropdown-nya dari mana?                                                                                  | 4, 8        |
| 10  | Data aktivitas (`<aksi>By`/`<aksi>At`: created, updated, approved, ...) dan nama orang (user/karyawan) ditampilkan dalam bentuk apa? Default `AvatarInTable` | 4           |

Untuk nomor 9: jika sumber dropdown belum punya komponen di `common/dataForm/`, rencanakan `SelectOption<Nama>` baru (dan store jika dipakai ulang) di plan bagian komponen baru.

Tab setting biasanya memuat semua data tanpa pagination. Jika API tidak menerima `search`/`page`, ikuti `.claude/skills/gx-coding/references/api-state-data-flow.md` bagian "API tanpa search / page".

## Edge Case Khas

-   Store data referensi tidak diperbarui setelah tambah/ubah/hapus, sehingga dropdown di fitur lain masih memakai data lama.
-   Hapus data yang masih dipakai: tampilkan pesan dari backend, jangan hapus baris dari list jika gagal.
-   Pindah tab membawa state form dari tab sebelumnya.
-   Mengganti filter tab tidak memicu request; request hanya lewat tombol Search (`.claude/skills/gx-coding/references/api-state-data-flow.md` bagian "Kapan request dikirim").
-   Data default (`isDefault`) tidak boleh dihapus atau diubah sembarangan.
