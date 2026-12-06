---
name: design-system
description: Design system GX ONE untuk micro-frontend React + Bootstrap/gx-core-theme. Pakai saat membuat atau mengubah halaman, komponen, form, tabel, modal, off-canvas, filter, empty/loading state, atau styling di projek GX ONE (gxone-fe-*, boilerplate-vite-ts), dan sebelum membuat komponen baru. Berisi indeks 159 komponen beserta status (aktif/lama/diganti), cara memilih wadah dan komponen yang mirip, susunan halaman, token --gx-*, dan aturan tampilan.
---

# GX ONE Design System

Skill ini menjawab **komponen dan pola apa yang dipakai**. Cara menulis kodenya (penamaan, import, struktur folder, hook data) tetap mengikuti rule projek di `.claude/rules/`. Jika berbeda, **rule projek menang**, dan perbedaannya disebut ke user.

## Alur Kerja

1. **Tentukan wadah dan susunan halaman** (modal, off-canvas, halaman terpisah; list, detail, form, tab) dengan [patterns.md](references/patterns.md).
2. **Cari komponen** di [components-index.md](references/components-index.md) sebelum menulis komponen baru. Cari berdasarkan nama dan kebutuhan (tombol, badge, tabel, upload, tanggal, ...).
3. **Cek status** di indeks:
    - `aktif`: boleh dipakai.
    - `lama`: jangan dipakai di kode baru; cari alternatif di docs kategorinya.
    - `diganti`: pakai komponen pengganti yang disebut.
    - Catatan "akan diganti ... setelah port UI Refresh": tetap dipakai, kecuali projek sudah punya komponen penggantinya (mis. workspace punya `PageHeader`, `FilterBar`, `EmptyState`, `SidePeek`, `SkeletonList`) dan rule projek memintanya.
4. **Baca bagian komponen** di `references/components/<kategori>.md`: fungsi, kapan dipakai dan tidak, prop penting, contoh.
5. **Pastikan komponen ada di projek.** Setiap projek menyalin komponen dari boilerplate pada waktu berbeda, jadi cek file di `src/<path>` projek dan props aslinya sebelum import. Jika tidak ada atau berbeda, beri tahu user; jangan membuat versi baru diam-diam.
6. **Styling** mengikuti [foundations.md](references/foundations.md): pilih warna berdasarkan peran, skala spacing 4px, empat radius, shadow hanya untuk elevasi. Lihat bagian Token di bawah untuk nilai yang boleh dipakai.
7. **Komponen baru** hanya jika tidak ada yang cocok setelah langkah 2–5. Jelaskan ke user alasannya dan komponen terdekat yang sudah dicoba.

## Token

-   Token `--gx-*` ([tokens.md](references/tokens.md)) **belum diadopsi semua projek**. Pakai hanya jika projek sudah memuatnya (cari `--gx-color-` di stylesheet projek atau dependency `gxone-tokens`).
-   Projek yang belum mengadopsi: pakai utility class Bootstrap dan `gx-core-theme` (`text-neutral-300`, `bg-neutral-500`, `mb-3`, ...) atau token projek yang sudah ada.
-   Workspace masih memakai token pilot `--ws-*`. Padanannya dengan `--gx-*` ada di [token-mapping.md](references/token-mapping.md).
-   Jangan menulis nilai mentah (hex, radius px, durasi) atau inline style di kode komponen.

## Aturan yang Paling Sering Terlewat

-   Form = `FormWrap` (elemen `<form>` + submit) **dan** `WrapFormContext` (nilai + change); keduanya terpisah, `FormWrap` tidak menyediakan context. Komponen `Form*` membaca nilai dari `WrapFormContext` berdasarkan prop `name`. `FormInputPassword` dan `FormUploadFileWithActionPreviewLogic` juga **wajib** di dalam `WrapFormContext`.
-   Modal dan off-canvas dibuka lewat ID (`actionModal` / `actionOffCanvas`) dan dirender di satu `CreatePortalLayout` di akhir halaman.
-   Lebar off-canvas hanya `50vw`, `80%`, atau `100%`. Detail dari list dibuka dengan klik baris (default).
-   Hapus lewat API memakai `ConfirmRemoveListLogic` dengan judul dan pesan default. Tombol hapus `BtnCircleRemove`, paling kiri di `.table-col-action`. Tidak ada tombol Delete di halaman detail.
-   `BtnPrimary` di halaman memakai `className="btn-sm"`; tombol sekunder `BtnInfo`.
-   Orang dan aktivitas (created/updated by) memakai `AvatarInTable`; nilai kosong ditampilkan `-`.
-   Warna status dari API memakai `BadgeStatusGeneral` (satu-satunya inline style yang disetujui, lewat helper `backgroundColorAndColor<Nama>`); warna tetap memakai `BadgeStatus`.
-   Dropdown data referensi memakai `SelectOption<Nama>` di `common/dataForm`; jangan menulis ulang dropdown untuk data yang sama.
-   Tidak ada card di dalam card. `CardNavTab` tidak dibungkus card lain.

## Referensi

| File                                                  | Isi                                                                                                  |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [components-index.md](references/components-index.md) | Semua komponen: tingkat, status, file, pengganti                                                     |
| `references/components/<kategori>.md`                 | form, general, card, modal-offcanvas, loading, data-form, common, structure                          |
| [patterns.md](references/patterns.md)                 | Memilih wadah, memilih komponen yang mirip, susunan halaman, pola pilot UI Refresh, kesalahan umum   |
| [foundations.md](references/foundations.md)           | Karakter, warna, tipografi, spacing, bentuk, gerak, dark mode, state wajib, aksesibilitas, anti-pola |
| [tokens.md](references/tokens.md)                     | Daftar token `--gx-*` dengan nilai light/dark                                                        |
| [token-mapping.md](references/token-mapping.md)       | Padanan token lama `--ws-*` → `--gx-*`                                                               |
| [theming.md](references/theming.md)                   | Tema dan tingkat kustomisasi komponen                                                                |
