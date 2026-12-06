<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/theming.md. Jangan edit manual. -->

# Theming

Cara membuat tampilan yang lebih fresh tanpa membuat ulang komponen dan tanpa menulis nilai mentah. Dasar keputusannya ada di ADR-004 dan ADR-005.

> **Status.** Mekanisme tema sudah disiapkan di `packages/tokens` (tiga tingkat, mode light/dark). Paket tema kedua (`gxone-fresh`) belum dibuat; dikerjakan di tahap D roadmap.

## 1. Prinsip

-   **Tema = kumpulan nilai token**, bukan kode komponen. Komponen membaca token semantic/component, jadi tema baru cukup mengganti nilainya.
-   **Primitive tidak diubah oleh tema.** Tema memetakan ulang peran (semantic) dan nilai milik komponen (component) ke palet yang sama, atau menambah warna palet baru jika memang dibutuhkan.
-   **Setiap tema punya light dan dark**, dan keduanya wajib lolos kontras 4.5:1.

## 2. Yang Dikunci dan yang Bebas

| Dikunci di semua tema                                   | Bebas per tema                                     |
| ------------------------------------------------------- | -------------------------------------------------- |
| Logo dan warna brand utama (`--gx-color-brand-primary`) | Radius (`--gx-radius-*`, `--gx-<komponen>-radius`) |
| Kontras teks minimal 4.5:1                              | Kepadatan (spacing, tinggi kontrol)                |
| State wajib (loading, kosong, error, disabled, sukses)  | Shadow dan gaya permukaan                          |
| Aksesibilitas (keyboard, fokus terlihat, ARIA)          | Gerak (durasi, easing)                             |
| Nama token dan API komponen                             | Tipografi sekunder (ukuran, line-height, berat)    |

## 3. Paket Tema

| Tema            | Isi                                              | Status       |
| --------------- | ------------------------------------------------ | ------------ |
| `gxone-classic` | Nilai token saat ini (`packages/tokens/src`)     | Ada          |
| `gxone-fresh`   | Eksplorasi tampilan baru di atas palet yang sama | Direncanakan |

Rencana mekanisme `gxone-fresh`:

-   File override di `packages/tokens/themes/gxone-fresh/` yang hanya berisi token semantic/component yang berbeda dari `gxone-classic`.
-   Output CSS tambahan dengan selector `[data-gx-theme='gxone-fresh']` (light) dan gabungannya dengan `data-bs-theme='dark'` (dark).
-   Projek memilih tema dengan atribut `data-gx-theme` di `<html>`. Tanpa atribut berarti `gxone-classic`.
-   Katalog punya pemilih tema untuk membandingkan keduanya berdampingan.

## 4. Kustomisasi Komponen

Jika tampilan satu komponen perlu berbeda, pakai tingkat paling rendah yang cukup:

| Tingkat | Cara                                                  | Contoh                                          |
| ------- | ----------------------------------------------------- | ----------------------------------------------- |
| 1       | Varian dan ukuran yang disediakan komponen            | `isOutline`, `btn-sm`, `isSmall`                |
| 2       | Prop `className*` per bagian komponen                 | `className`, `classNameHeader`, `classNameBody` |
| 3       | Susun ulang dari komponen yang lebih kecil (compound) | Card + header sendiri, bukan card baru          |
| 4       | Komponen baru di projek yang tetap membaca token      | Hanya setelah tingkat 1–3 tidak cukup           |

Di setiap tingkat, nilai visual tetap memakai token. Kebebasan ada pada **nilai token per tema**, bukan pada nilai mentah di kode.

## 5. Proses Membuat Tema Baru

1. Eksplorasi arah visual dulu (Figma atau prototype artifact), dengan komponen nyata dari katalog sebagai acuan.
2. Setelah arah disetujui, tuliskan sebagai override token. Jangan ubah kode komponen.
3. Cek kontras light dan dark untuk semua pasangan teks/latar.
4. Bandingkan di katalog dengan pemilih tema.
5. Catat keputusan sebagai ADR baru.
