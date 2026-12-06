<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/patterns/README.md. Jangan edit manual. -->

# Pola Halaman

Cara memilih wadah interaksi dan menyusun halaman dari komponen yang ada. Bagian 1–3 adalah **pola standar** yang dipakai semua projek (sumber: boilerplate `composition.md`). Bagian 4 adalah **pola pilot** dari UI Refresh workspace yang belum ada di boilerplate.

-   Designer dan PM: cukup baca tabel di setiap bagian.
-   Developer: kerangka komponen dan file acuan ada di bawah setiap tabel. Aturan lengkap untuk AI ada di `.claude/rules/component/composition.md` setiap projek.

## 1. Memilih Wadah

| Kebutuhan                                          | Wadah                                                    | Ukuran              |
| -------------------------------------------------- | -------------------------------------------------------- | ------------------- |
| Tambah/ubah data kecil (1–4 field)                 | Modal form (`ModalWithActionFormCRUDLogic`)              | Ukuran bawaan modal |
| Form sedang, list di belakang tetap perlu terlihat | Off-canvas form (`OffCanvasWithActionFormCRUDLogic`)     | `50vw`              |
| Form sangat besar tapi tetap di konteks list       | `OffCanvasGeneral`                                       | `100%`              |
| Form panjang (banyak section, perhitungan, draft)  | Halaman terpisah                                         | Lihat 3c            |
| Detail lengkap satu data                           | `OffCanvasGeneral`                                       | `80%`               |
| Detail dengan beberapa tab atau aksi sendiri       | Halaman detail terpisah                                  | Lihat 3d            |
| Detail singkat (beberapa field)                    | `ModalMiddle` + `VerticalDataPreview`                    | Ukuran bawaan modal |
| Review sebelum submit                              | Off-canvas ringkasan atau modal preview                  | -                   |
| Hapus, void, atau cancel lewat API                 | `ConfirmRemoveListLogic`                                 | -                   |
| Notifikasi sukses / "sedang diproses"              | `ModalMiddle` tanpa tombol tutup + ikon                  | -                   |
| Approve/reject banyak data sekaligus               | Checkbox per baris + `FooterSubmit` → konfirmasi → hasil | -                   |

Aturan pendukung:

-   **Lebar off-canvas hanya `50vw`, `80%`, atau `100%`.** Jangan memakai satuan lain.
-   **Sidebar disembunyikan** hanya untuk tabel yang sangat lebar, atau halaman form/detail yang butuh lebar. Tabel sempit tidak menyembunyikan sidebar.
-   **Membuka detail dari list: klik satu baris** (default). Tombol di dalam baris tidak ikut membuka detail. Tombol/ikon Detail atau item dropdown hanya jika dipilih saat menyusun spec.

## 2. Memilih di Antara Komponen yang Mirip

| Kebutuhan                                            | Pakai                                                           |
| ---------------------------------------------------- | --------------------------------------------------------------- |
| Pilihan statis kecil yang ditulis di kode            | `FormSelectOption`                                              |
| Data referensi dari API yang dipakai ulang           | `SelectOption<Nama>` di `common/dataForm` (buat jika belum ada) |
| Data besar yang harus dicari                         | `Search<Nama>` di `common/dataForm`                             |
| Pilihan berhierarki atau "check all"                 | `SelectTreeOption<Nama>`                                        |
| Satu pilihan dari 2–4 opsi yang perlu terlihat semua | `FormRadioButtonMulti`                                          |
| Beberapa pilihan dari daftar pendek                  | `FormCheckboxMulti`                                             |
| List halaman penuh, kolom sederhana                  | `TableThemeLogic`                                               |
| Banyak field per baris, header sticky, tabel di form | `TableRowThemeLogic`                                            |
| Navigasi halaman list                                | `Pagination` (`LoadMore` hanya untuk infinite scroll)           |
| Nama orang dan aktivitas (created/updated by)        | `AvatarInTable`                                                 |
| Status dengan warna tetap dari frontend              | `BadgeStatus` + konfigurasi warna                               |
| Status dengan warna dari API                         | `BadgeStatusGeneral` (satu-satunya inline style yang disetujui) |
| Hapus lewat API                                      | `ConfirmRemoveListLogic` (judul dan pesan memakai default)      |
| Konfirmasi ya/tidak umum                             | `ModalConfirm`                                                  |
| Satu file / banyak lampiran dengan preview           | `FormUploadFile` / `FormUploadFileWithActionPreviewLogic`       |
| Grid label–nilai di detail                           | `HorizontalLoopDataLogic`                                       |

Aturan tampilan yang berlaku di semua halaman:

-   Nilai kosong ditampilkan `-`.
-   Tombol aksi baris dibungkus `.table-col-action`. Tombol hapus (`BtnCircleRemove`) selalu **paling kiri**.
-   Tombol utama di halaman memakai ukuran kecil (`btn-sm`).

## 3. Susunan Halaman

Semua modal dan off-canvas milik halaman dirender di satu `CreatePortalLayout` di akhir halaman.

### a. Halaman list

```
<Fitur>.page
├── CardListData (judul, tombol Add / ganti mode di kanan)
│   ├── AdvanceSearch
│   ├── Tabel (TableThemeLogic | TableRowThemeLogic) atau kartu
│   └── Pagination
└── CreatePortalLayout (modal, off-canvas, konfirmasi hapus)
```

Acuan: boilerplate `page/example/test/ExampleTest.page.tsx`.

### b. List dengan detail off-canvas

Klik baris → data terpilih disimpan → off-canvas `80%` terbuka → detail diambil dari API detail. Acuan: billing `page/invoice/`.

### c. Halaman form

| Bentuk         | Susunan                                                                                                | Acuan                                    |
| -------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| Form panjang   | Breadcrumb → form (section pendukung kiri, section utama kanan, masing-masing `Card`) → `FooterSubmit` | billing `page/invoice/`                  |
| Form sederhana | `Card` berisi baris form (`GeneralRowForm`) → `FooterSubmit` → modal konfirmasi                        | customer `page/batch-invoice-generator/` |

Add, edit, dan draft memakai **satu form** yang dibedakan dengan flag, bukan komponen terpisah.

### d. Halaman detail

```
<Fitur>Detail.page
├── NavBreadcrumb (List → Detail, filter list dibawa)
├── PageTitle "<Fitur> Detail" · [aksi khusus] · Edit · Back
├── Card info utama (HorizontalLoopDataLogic)
├── CardNavTab (opsional, tidak dibungkus card lain)
└── CreatePortalLayout
```

-   Header hanya **Edit** dan **Back** (Back paling akhir). **Tidak ada tombol Delete** di halaman detail; hapus dari list.
-   Kembali ke list membawa filter terakhir, supaya tidak ter-reset.

Acuan: business `page/productMarketing/ProductMarketingDetail.page.tsx`.

### e. Halaman dengan tab

`PageTitle` → `CardNavTab`. Setiap tab punya data dan aksinya sendiri. Data yang dipakai beberapa tab dibagikan dari halaman.

### f. Fitur besar

Satu halaman dengan beberapa menu/tab yang masing-masing punya data dan aksi sendiri, dibagi menjadi container per tab. Acuan: customer `page/customer/Customer.page.tsx`.

### g. Placeholder

Menu yang belum siap memakai `PageComingSoonLayout`; route dan menu tetap didaftarkan.

## 4. Pola Pilot UI Refresh

Dipakai di workspace (Daily Report, Activity) dan **belum ada di boilerplate**. Komponen ini masuk design system setelah port ke boilerplate disetujui (ADR-001).

| Pola           | Komponen                                 | Menggantikan                                     |
| -------------- | ---------------------------------------- | ------------------------------------------------ |
| Header halaman | `PageHeader`                             | `CardListData` sebagai pembungkus list           |
| P1 Skeleton    | `SkeletonList`, `SidePeek isLoading`     | `LoadingInPage`, `LoadingNotAvailable` saat muat |
| P2 Empty state | `EmptyState`                             | `NotAvailable`                                   |
| P3 Side-peek   | `SidePeek`                               | `OffCanvasGeneral` untuk detail tanpa tab/aksi   |
| P5 Filter bar  | `FilterBar` + `Chip` + `DateRangeFilter` | `AdvanceSearch`                                  |

Susunan halaman list pilot:

```
<Fitur>.page
├── PageHeader (judul, satu kalimat deskripsi, aksi)
├── FilterBar (chip preset, rentang tanggal, input; jumlah hasil di kanan)
├── list + side-peek berdampingan (side-peek turun ke bawah di layar sempit)
│   ├── SkeletonList | EmptyState | item
│   └── Pagination
└── CreatePortalLayout
```

## 5. Kesalahan Umum

Ditemukan di projek yang sudah berjalan; jangan disalin.

-   `CardNavTab` dibungkus `Card` atau `CardListData` (CardNavTab sudah berupa card).
-   `CardListData` dipakai sebagai section form; section form memakai `Card`.
-   `AdvanceSearch` kosong dipakai sebagai pemberi jarak.
-   Lebar off-canvas dengan satuan acak.
-   Tombol Delete di halaman detail.
-   Fetch manual dengan `useState` + `useEffect` di komponen; pakai hook data atau store.
-   Dropdown untuk data yang sama ditulis ulang, bukan memakai `SelectOption<Nama>` yang sudah ada.
-   `<button>` HTML atau teks yang bisa diklik di samping komponen tombol.
-   Komponen dari fitur lain diimpor lewat folder fitur itu; pindahkan ke `common/`.
