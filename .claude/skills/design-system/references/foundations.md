<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/foundations/README.md. Jangan edit manual. -->

# Foundations

Dasar visual semua halaman GX ONE: karakter, warna, tipografi, spacing, bentuk, gerak, dark mode, dan aksesibilitas. Dokumen ini menjelaskan **kapan memakai apa**. Nilai setiap token ada di [Daftar Token](tokens.md), yang dibuat otomatis dari `packages/tokens`.

> **Asal.** Arah visual ini berasal dari pilot UI Refresh di workspace (desain kontrak `ui-direction.md`, disetujui 2026-11-27) dan dibuat umum untuk semua projek. Token `--gx-*` belum dipakai projek mana pun; adopsi menunggu port UI Refresh ke boilerplate (README).

## 1. Karakter

GX ONE adalah alat kerja internal yang dibuka setiap hari. Tampilannya harus terasa **tenang, padat, dan cepat**.

| Prinsip                              | Artinya di halaman                                                                                        |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Tugas di depan, dekorasi di belakang | Aksi utama dan data lebih menonjol dari ornamen. Tidak ada hero, ilustrasi besar, atau statistik hiasan   |
| Konteks tidak hilang                 | Lihat atau ubah data tanpa meninggalkan list jika memungkinkan (side-peek, modal, off-canvas)             |
| Umpan balik instan                   | Setiap aksi langsung memberi respons (skeleton, perubahan di tempat), lalu dikonfirmasi API               |
| Familiar lebih dulu                  | Tabel, form, tab, menu, dan dialog tetap berbentuk standar. Kebaruan datang dari alur, bukan kontrol aneh |
| Satu kosakata                        | Satu gaya tombol, satu set ikon, satu skala spacing per halaman. Variasi harus punya alasan               |

Kuning brand dipakai **hemat**: tombol aksi utama, penanda item terpilih (border + latar lembut), dan avatar. Bukan untuk latar section atau dekorasi.

## 2. Warna

Pilih warna berdasarkan **peran**, bukan berdasarkan nilai. Kode komponen memakai token semantic (`--gx-color-*`), tidak memakai palet primitive atau kode hex.

| Kebutuhan                             | Token                                                         |
| ------------------------------------- | ------------------------------------------------------------- |
| Latar halaman                         | `--gx-color-surface-base`                                     |
| Card, panel, filter bar               | `--gx-color-surface-raised`                                   |
| Input pencarian, area baca            | `--gx-color-surface-sunken`                                   |
| Popover, dropdown (di atas panel)     | `--gx-color-surface-overlay`                                  |
| Item terpilih, chip aktif             | `--gx-color-surface-selected` + teks `--gx-color-selected-on` |
| Latar di belakang modal               | `--gx-color-scrim`                                            |
| Garis pemisah, border card            | `--gx-color-border-subtle`                                    |
| Border input dan tombol outline       | `--gx-color-border-input`                                     |
| Judul dan isi utama                   | `--gx-color-text-primary`                                     |
| Label, cuplikan                       | `--gx-color-text-secondary`                                   |
| Meta (waktu, jumlah), placeholder     | `--gx-color-text-muted`                                       |
| Ikon dekoratif saja                   | `--gx-color-icon-decorative` (jangan untuk teks)              |
| Tombol utama                          | `--gx-color-accent-default` + teks `--gx-color-accent-on`     |
| Status (info, netral, sukses, bahaya) | `--gx-color-feedback-<status>-soft` (latar) + `-fg` (teks)    |

Warna status yang dikirim API (mis. warna status di setting) tetap memakai warna dari response, lewat `BadgeStatusGeneral` (lihat [components](components-index.md)).

## 3. Tipografi

-   Font **Inter** untuk semua teks. Berat yang dipakai hanya 400, 500, dan 600.
-   Monospace (`--gx-font-family-mono`) hanya untuk nilai mentah atau JSON.
-   Skala ukuran: `xs` 12px (badge, meta) · `sm` 13px (chip, cuplikan) · `md` 14px (body, tombol) · `lg` 16px (judul panel) · `xl` 20px (judul section) · `2xl` 24px (judul halaman). Setiap ukuran punya line-height pasangan (`--gx-font-line-height-*`).
-   Maksimal tiga ukuran dalam satu area, di luar judul.
-   Angka di tabel memakai `tabular-nums` supaya rata.

## 4. Spacing dan Ukuran

-   Skala dasar **4px**: `--gx-space-1` (4px) sampai `--gx-space-6` (24px).
-   Kelompokkan dengan spacing dan alignment dulu. Card hanya untuk memisahkan area yang berbeda fungsi; **tidak ada card di dalam card**.
-   Tinggi kontrol: `--gx-control-height-sm` (32px: chip, tombol di panel, tombol ikon) dan `--gx-control-height-md` (36px: tombol header, input pencarian).
-   Target klik minimal 32 × 32px di desktop.
-   Utility Bootstrap tetap boleh dipakai jika nilainya sama (`gap-2` = 8px, `gap-3` = 16px).

## 5. Bentuk, Kedalaman, Fokus

| Hal    | Aturan                                                                                                                                                                                                    |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Radius | Hanya empat nilai: `sm` 6px (badge), `md` 8px (tombol, input, card), `lg` 12px (panel, popover), `pill` (chip, avatar). Komponen memakai token component (`--gx-button-radius`, `--gx-panel-radius`, ...) |
| Shadow | Menandai elevasi, bukan dekorasi. Card normal tanpa shadow, cukup border. `sm` untuk item terpilih, `md` untuk popover/dropdown, `lg` untuk side-peek/palette                                             |
| Fokus  | Semua kontrol memakai `--gx-focus-ring` pada `:focus-visible`. Elemen yang tidak bisa memakai box-shadow (baris tabel) memakai `--gx-focus-outline` sebagai outline 2px                                   |

## 6. Gerak

-   Gerak hanya untuk menjelaskan perubahan state, transisi, atau umpan balik. Tidak ada animasi saat halaman dimuat biasa, dan tidak ada animasi berurutan (stagger) untuk konten rutin.
-   Durasi: `fast` 120ms (hover, selected), `base` 200ms (expand, popover), `slow` 280ms (side-peek masuk). Easing `out` untuk elemen masuk, `in` untuk elemen keluar.
-   Hanya `opacity` dan `transform` yang dianimasikan, kecuali transisi warna border/latar saat hover dan selected.
-   Hormati `prefers-reduced-motion: reduce`: semua durasi menjadi 0.
-   Tanpa library animasi; CSS transition cukup.

## 7. Dark Mode

-   Dark mode aktif dengan atribut `data-bs-theme="dark"` di `<html>`, sama dengan `gx-core-theme`.
-   Token yang berbeda di dark mode sudah punya nilai dark sendiri. Komponen yang memakai token semantic otomatis ikut; **jangan menulis style dark terpisah** di komponen.
-   Setiap komponen baru dicek di light dan dark (kontras, border, shadow).

## 8. Kepadatan dan Layout

-   Satu aksi utama per area (tombol utama). Aksi lain sekunder atau masuk menu.
-   Data tabular (banyak kolom yang dibandingkan) memakai tabel; tinggi baris sekitar 44px. Feed atau data harian boleh memakai kartu per item.
-   Lebar maksimal konten `--gx-layout-content-max` (1360px). Elemen sticky dimulai di bawah navbar shell (`--gx-layout-sticky-top`, 64px).
-   Responsif secara struktur: panel samping turun ke bawah list di layar sempit, bukan dikecilkan.

## 9. State Wajib

Setiap area yang menampilkan data menangani state yang memang bisa terjadi:

| State           | Tampilan                                                                   |
| --------------- | -------------------------------------------------------------------------- |
| Loading pertama | Skeleton yang bentuknya menyerupai isi                                     |
| Loading ulang   | Isi lama tetap tampil dengan indikator kecil                               |
| Kosong          | Empty state dengan aksi; bedakan "belum ada data" dan "filter tidak cocok" |
| Error           | Toast otomatis dari layer API + pesan di area data dengan tombol coba lagi |
| Disabled        | Kontrol tetap terlihat; alasan di tooltip jika tidak jelas                 |
| Sukses          | Umpan balik di tempat (item atau badge berubah), toast seperlunya          |

## 10. Aksesibilitas

-   Semua kontrol bisa dipakai dengan keyboard, dan fokus terlihat.
-   Kontras teks minimal **4.5:1** di light dan dark. Teks di atas kuning selalu memakai `--gx-color-accent-on`.
-   Ikon tanpa label wajib punya `aria-label` atau tooltip; ikon dekoratif diberi `aria-hidden`.
-   Chip memakai `aria-pressed`, item terpilih memakai `aria-current`, popover dan panel samping punya `aria-label`.
-   Overlay (side-peek, popover, modal) mengembalikan fokus ke pemicunya saat ditutup.

## 11. Anti-pola

Jangan dipakai kecuali diminta secara eksplisit:

-   Gradient ungu/biru, glassmorphism, blur latar, glow.
-   Setiap section dibungkus card, atau card di dalam card.
-   Garis aksen tebal di sisi kiri kartu.
-   Kartu statistik hiasan yang tidak dipakai untuk keputusan.
-   Emoji sebagai ikon, atau beberapa set ikon dalam satu halaman.
-   Shadow di semua elemen; radius di luar empat nilai di atas.
-   Teks penjelas panjang di atas form atau tabel.
-   Semua konten rata tengah di halaman kerja.
-   Kontrol standar yang dibuat "unik" (dropdown custom tanpa keyboard, toggle tanpa label).
-   Nilai mentah (hex, px radius, durasi) atau inline style di kode komponen. Pakai token.
