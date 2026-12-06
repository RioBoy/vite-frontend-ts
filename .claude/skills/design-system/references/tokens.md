<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/foundations/tokens.md. Jangan edit manual. -->

# Daftar Token

> Dibuat oleh `packages/tokens/build.mjs` dari `packages/tokens/src`. **Jangan edit manual**; ubah token di sumbernya lalu jalankan `npm run tokens:build`. Cara memilih token ada di [README foundations](foundations.md). Kolom Light/Dark adalah nilai hasil resolve; di CSS, token semantic dan component ditulis sebagai referensi `var()`.

Total 163 token. Mode dark aktif dengan atribut `data-bs-theme="dark"` di `<html>`, sama dengan `gx-core-theme`.

## Semantic: dipakai kode komponen

### `color.surface`

| Token                         | Light     | Dark      | Dipakai untuk                      |
| ----------------------------- | --------- | --------- | ---------------------------------- |
| `--gx-color-surface-base`     | `#f4f6f9` | `#10100f` | Latar halaman                      |
| `--gx-color-surface-raised`   | `#ffffff` | `#181819` | Card, filter bar, side-peek        |
| `--gx-color-surface-sunken`   | `#f9f9fc` | `#272725` | Input pencarian, area baca         |
| `--gx-color-surface-overlay`  | `#ffffff` | `#2c2c2e` | Popover, dropdown, command palette |
| `--gx-color-surface-selected` | `#fefae6` | `#322800` | Item terpilih, chip aktif          |

### `color.scrim`

| Token              | Light                    | Dark                        | Dipakai untuk                                                             |
| ------------------ | ------------------------ | --------------------------- | ------------------------------------------------------------------------- |
| `--gx-color-scrim` | `rgba(69, 69, 96, 0.25)` | `rgba(189, 189, 189, 0.25)` | Latar overlay modal/palette (sama dengan --gx-custom-modal gx-core-theme) |

### `color.border`

| Token                       | Light     | Dark      | Dipakai untuk                                                                       |
| --------------------------- | --------- | --------- | ----------------------------------------------------------------------------------- |
| `--gx-color-border-subtle`  | `#f0f0f5` | `#2a2a2a` | Border card, pemisah                                                                |
| `--gx-color-border-control` | `#e1e3ea` | `#525254` | Border chip dan kontrol sekunder                                                    |
| `--gx-color-border-input`   | `#c9c9d8` | `#454545` | Border input dan tombol outline (sama dengan --gx-input-border-color gx-core-theme) |
| `--gx-color-border-hover`   | `#acadc1` | `#686868` | Hover card dan chip                                                                 |

### `color.text`

| Token                       | Light     | Dark      | Dipakai untuk                                 |
| --------------------------- | --------- | --------- | --------------------------------------------- |
| `--gx-color-text-primary`   | `#26273b` | `#dadada` | Judul, nama, isi                              |
| `--gx-color-text-secondary` | `#454560` | `#bdbdbd` | Cuplikan, label form, judul grup              |
| `--gx-color-text-muted`     | `#6f708b` | `#8f8f8f` | Meta (waktu, jumlah), breadcrumb, placeholder |

### `color.icon`

| Token                        | Light     | Dark      | Dipakai untuk                                          |
| ---------------------------- | --------- | --------- | ------------------------------------------------------ |
| `--gx-color-icon-decorative` | `#acadc1` | `#686868` | Hanya ikon dekoratif; kontras < 3:1, jangan untuk teks |

### `color.accent`

| Token                       | Light     | Dark | Dipakai untuk                                         |
| --------------------------- | --------- | ---- | ----------------------------------------------------- |
| `--gx-color-accent-default` | `#f9c900` | sama | Tombol utama, border item terpilih (sama di dua mode) |
| `--gx-color-accent-on`      | `#26273b` | sama | Teks di atas accent (tetap gelap di dua mode)         |

### `color.selected`

| Token                    | Light     | Dark      | Dipakai untuk                 |
| ------------------------ | --------- | --------- | ----------------------------- |
| `--gx-color-selected-on` | `#322800` | `#fefae6` | Teks di atas surface.selected |

### `color.feedback`

| Token                               | Light     | Dark                    | Dipakai untuk                     |
| ----------------------------------- | --------- | ----------------------- | --------------------------------- |
| `--gx-color-feedback-info-soft`     | `#eceffd` | `rgb(61 92 230 / 20%)`  | Latar badge informasi             |
| `--gx-color-feedback-info-fg`       | `#2b40a1` | `#c3ccf7`               | Teks badge informasi              |
| `--gx-color-feedback-neutral-soft`  | `#f0f0f5` | `#2a2a2a`               | Latar badge netral                |
| `--gx-color-feedback-neutral-fg`    | `#454560` | `#bdbdbd`               | Teks badge netral                 |
| `--gx-color-feedback-success-soft`  | `#e6f7ef` | `rgb(45 185 134 / 16%)` | Latar nilai baru / sukses         |
| `--gx-color-feedback-success-fg`    | `#1c6e50` | `#6fd3ac`               | Teks sukses                       |
| `--gx-color-feedback-danger-soft`   | `#fdecee` | `rgb(222 82 99 / 16%)`  | Latar status bahaya               |
| `--gx-color-feedback-danger-fg`     | `#a73442` | `#f08c99`               | Teks bahaya, tombol hapus outline |
| `--gx-color-feedback-danger-border` | `#de5263` | sama                    | Border tombol hapus outline       |

### `font`

| Token                       | Light                                                                         | Dark | Dipakai untuk           |
| --------------------------- | ----------------------------------------------------------------------------- | ---- | ----------------------- |
| `--gx-font-family-base`     | `Inter`                                                                       | sama | Semua teks              |
| `--gx-font-family-mono`     | `ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace` | sama | Hanya nilai mentah/JSON |
| `--gx-font-weight-regular`  | `400`                                                                         | sama | -                       |
| `--gx-font-weight-medium`   | `500`                                                                         | sama | -                       |
| `--gx-font-weight-semibold` | `600`                                                                         | sama | -                       |
| `--gx-font-size-xs`         | `12px`                                                                        | sama | -                       |
| `--gx-font-size-sm`         | `13px`                                                                        | sama | -                       |
| `--gx-font-size-md`         | `14px`                                                                        | sama | -                       |
| `--gx-font-size-lg`         | `16px`                                                                        | sama | -                       |
| `--gx-font-size-xl`         | `20px`                                                                        | sama | -                       |
| `--gx-font-size-2xl`        | `24px`                                                                        | sama | -                       |
| `--gx-font-line-height-xs`  | `18px`                                                                        | sama | -                       |
| `--gx-font-line-height-sm`  | `20px`                                                                        | sama | -                       |
| `--gx-font-line-height-md`  | `22px`                                                                        | sama | -                       |
| `--gx-font-line-height-lg`  | `24px`                                                                        | sama | -                       |
| `--gx-font-line-height-xl`  | `28px`                                                                        | sama | -                       |
| `--gx-font-line-height-2xl` | `32px`                                                                        | sama | -                       |

### `motion`

| Token                       | Light                        | Dark | Dipakai untuk                                 |
| --------------------------- | ---------------------------- | ---- | --------------------------------------------- |
| `--gx-motion-duration-fast` | `120ms`                      | sama | Hover/selected kartu dan chip                 |
| `--gx-motion-duration-base` | `200ms`                      | sama | Expand/collapse, popover, fade skeleton → isi |
| `--gx-motion-duration-slow` | `280ms`                      | sama | Side-peek masuk                               |
| `--gx-motion-easing-out`    | `cubic-bezier(0.2, 0, 0, 1)` | sama | Elemen masuk                                  |
| `--gx-motion-easing-in`     | `cubic-bezier(0.4, 0, 1, 1)` | sama | Elemen keluar                                 |

### `radius`

| Token              | Light   | Dark | Dipakai untuk                                             |
| ------------------ | ------- | ---- | --------------------------------------------------------- |
| `--gx-radius-sm`   | `6px`   | sama | Badge                                                     |
| `--gx-radius-md`   | `8px`   | sama | Tombol, input, card list (= $border-radius gx-core-theme) |
| `--gx-radius-lg`   | `12px`  | sama | Panel: filter bar, side-peek, popover, empty state        |
| `--gx-radius-pill` | `999px` | sama | Chip, avatar                                              |

### `shadow`

| Token            | Light                             | Dark                           | Dipakai untuk              |
| ---------------- | --------------------------------- | ------------------------------ | -------------------------- |
| `--gx-shadow-sm` | `0 1px 2px rgb(38 39 59 / 6%)`    | `0 1px 2px rgb(0 0 0 / 40%)`   | Card terpilih              |
| `--gx-shadow-md` | `0 4px 12px rgb(38 39 59 / 12%)`  | `0 4px 12px rgb(0 0 0 / 45%)`  | Popover, dropdown          |
| `--gx-shadow-lg` | `0 12px 32px rgb(38 39 59 / 12%)` | `0 12px 32px rgb(0 0 0 / 55%)` | Side-peek, command palette |

### `focus`

| Token                | Light                            | Dark                               | Dipakai untuk                                                    |
| -------------------- | -------------------------------- | ---------------------------------- | ---------------------------------------------------------------- |
| `--gx-focus-ring`    | `0 0 0 3px rgb(61 92 230 / 35%)` | `0 0 0 3px rgb(125 146 238 / 50%)` | Fokus keyboard semua kontrol (:focus-visible)                    |
| `--gx-focus-outline` | `rgb(61 92 230 / 60%)`           | `rgb(125 146 238 / 70%)`           | Fokus elemen tanpa box-shadow (baris tabel), sebagai outline 2px |

### `space`

| Token          | Light  | Dark | Dipakai untuk |
| -------------- | ------ | ---- | ------------- |
| `--gx-space-1` | `4px`  | sama | -             |
| `--gx-space-2` | `8px`  | sama | -             |
| `--gx-space-3` | `12px` | sama | -             |
| `--gx-space-4` | `16px` | sama | -             |
| `--gx-space-5` | `20px` | sama | -             |
| `--gx-space-6` | `24px` | sama | -             |

## Component: nilai milik komponen

### `control`

| Token                    | Light  | Dark | Dipakai untuk                                 |
| ------------------------ | ------ | ---- | --------------------------------------------- |
| `--gx-control-height-sm` | `32px` | sama | Chip, tombol di panel, tombol ikon            |
| `--gx-control-height-md` | `36px` | sama | Tombol header, input pencarian, input tanggal |

### `button`

| Token                | Light | Dark | Dipakai untuk |
| -------------------- | ----- | ---- | ------------- |
| `--gx-button-radius` | `8px` | sama | -             |

### `input`

| Token               | Light     | Dark      | Dipakai untuk |
| ------------------- | --------- | --------- | ------------- |
| `--gx-input-radius` | `8px`     | sama      | -             |
| `--gx-input-border` | `#c9c9d8` | `#454545` | -             |

### `card`

| Token              | Light | Dark | Dipakai untuk |
| ------------------ | ----- | ---- | ------------- |
| `--gx-card-radius` | `8px` | sama | -             |

### `panel`

| Token               | Light  | Dark | Dipakai untuk                               |
| ------------------- | ------ | ---- | ------------------------------------------- |
| `--gx-panel-radius` | `12px` | sama | Filter bar, side-peek, popover, empty state |

### `chip`

| Token              | Light   | Dark | Dipakai untuk |
| ------------------ | ------- | ---- | ------------- |
| `--gx-chip-radius` | `999px` | sama | -             |

### `badge`

| Token               | Light | Dark | Dipakai untuk |
| ------------------- | ----- | ---- | ------------- |
| `--gx-badge-radius` | `6px` | sama | -             |

### `avatar`

| Token                 | Light     | Dark      | Dipakai untuk              |
| --------------------- | --------- | --------- | -------------------------- |
| `--gx-avatar-size-md` | `36px`    | sama      | Avatar di kartu list       |
| `--gx-avatar-size-lg` | `40px`    | sama      | Avatar di header side-peek |
| `--gx-avatar-bg`      | `#fde999` | `#322800` | Latar avatar inisial       |
| `--gx-avatar-fg`      | `#322800` | `#fde999` | Huruf avatar               |

### `skeleton`

| Token                     | Light     | Dark      | Dipakai untuk               |
| ------------------------- | --------- | --------- | --------------------------- |
| `--gx-skeleton-base`      | `#eceef3` | `#232324` | Warna dasar skeleton        |
| `--gx-skeleton-highlight` | `#f7f8fb` | `#2c2c2e` | Kilau skeleton              |
| `--gx-skeleton-duration`  | `1.2s`    | sama      | Satu putaran kilau skeleton |

### `side-peek`

| Token                      | Light   | Dark | Dipakai untuk |
| -------------------------- | ------- | ---- | ------------- |
| `--gx-side-peek-width-min` | `380px` | sama | -             |
| `--gx-side-peek-width-max` | `480px` | sama | -             |

### `layout`

| Token                     | Light    | Dark | Dipakai untuk                                         |
| ------------------------- | -------- | ---- | ----------------------------------------------------- |
| `--gx-layout-content-max` | `1360px` | sama | Lebar maksimal konten halaman                         |
| `--gx-layout-sticky-top`  | `64px`   | sama | Jarak atas elemen sticky = tinggi navbar shell GX ONE |

## Primitive: palet, hanya bahan token lain

### `color`

| Token                        | Light     | Dark | Dipakai untuk |
| ---------------------------- | --------- | ---- | ------------- |
| `--gx-color-brand-primary`   | `#f9c900` | sama | -             |
| `--gx-color-brand-secondary` | `#606060` | sama | -             |
| `--gx-color-neutral-100`     | `#26273b` | sama | -             |
| `--gx-color-neutral-200`     | `#454560` | sama | -             |
| `--gx-color-neutral-300`     | `#6f708b` | sama | -             |
| `--gx-color-neutral-400`     | `#acadc1` | sama | -             |
| `--gx-color-neutral-500`     | `#f0f0f5` | sama | -             |
| `--gx-color-neutral-600`     | `#f9f9fc` | sama | -             |
| `--gx-color-neutral-700`     | `#f4f6f9` | sama | -             |
| `--gx-color-gray-100`        | `#f9f9f9` | sama | -             |
| `--gx-color-gray-200`        | `#f4f4f4` | sama | -             |
| `--gx-color-gray-300`        | `#e1e3ea` | sama | -             |
| `--gx-color-gray-400`        | `#b5b5c3` | sama | -             |
| `--gx-color-gray-500`        | `#a1a5b7` | sama | -             |
| `--gx-color-gray-600`        | `#7e8299` | sama | -             |
| `--gx-color-gray-700`        | `#5e6278` | sama | -             |
| `--gx-color-gray-800`        | `#3f4254` | sama | -             |
| `--gx-color-gray-900`        | `#181c32` | sama | -             |
| `--gx-color-tint-100`        | `#322800` | sama | -             |
| `--gx-color-tint-200`        | `#ae8d00` | sama | -             |
| `--gx-color-tint-300`        | `#f9c900` | sama | -             |
| `--gx-color-tint-400`        | `#fbd94d` | sama | -             |
| `--gx-color-tint-500`        | `#fde999` | sama | -             |
| `--gx-color-tint-600`        | `#fefae6` | sama | -             |
| `--gx-color-blue-100`        | `#18255c` | sama | -             |
| `--gx-color-blue-200`        | `#2b40a1` | sama | -             |
| `--gx-color-blue-300`        | `#3d5ce6` | sama | -             |
| `--gx-color-blue-400`        | `#647deb` | sama | -             |
| `--gx-color-blue-500`        | `#c5cef8` | sama | -             |
| `--gx-color-blue-600`        | `#eceffd` | sama | -             |
| `--gx-color-success-100`     | `#208e66` | sama | -             |
| `--gx-color-success-200`     | `#2db986` | sama | -             |
| `--gx-color-success-300`     | `#c0f4e1` | sama | -             |
| `--gx-color-danger-100`      | `#a73442` | sama | -             |
| `--gx-color-danger-200`      | `#de5263` | sama | -             |
| `--gx-color-danger-300`      | `#facdd3` | sama | -             |
| `--gx-color-warning-100`     | `#a58d38` | sama | -             |
| `--gx-color-warning-200`     | `#efcf5d` | sama | -             |
| `--gx-color-warning-300`     | `#f8efd1` | sama | -             |
| `--gx-color-info-100`        | `#3461a5` | sama | -             |
| `--gx-color-info-200`        | `#669ae8` | sama | -             |
| `--gx-color-info-300`        | `#dce8fa` | sama | -             |
| `--gx-color-white`           | `#ffffff` | sama | -             |
| `--gx-color-black`           | `#000000` | sama | -             |

### `color.dark`

| Token                         | Light     | Dark | Dipakai untuk |
| ----------------------------- | --------- | ---- | ------------- |
| `--gx-color-dark-neutral-100` | `#dadada` | sama | -             |
| `--gx-color-dark-neutral-200` | `#bdbdbd` | sama | -             |
| `--gx-color-dark-neutral-300` | `#8f8f8f` | sama | -             |
| `--gx-color-dark-neutral-400` | `#686868` | sama | -             |
| `--gx-color-dark-neutral-500` | `#2a2a2a` | sama | -             |
| `--gx-color-dark-neutral-600` | `#272725` | sama | -             |
| `--gx-color-dark-neutral-700` | `#10100f` | sama | -             |
| `--gx-color-dark-gray-100`    | `#2c2c2e` | sama | -             |
| `--gx-color-dark-gray-200`    | `#404041` | sama | -             |
| `--gx-color-dark-gray-300`    | `#525254` | sama | -             |
| `--gx-color-dark-gray-400`    | `#656566` | sama | -             |
| `--gx-color-dark-gray-500`    | `#787879` | sama | -             |
| `--gx-color-dark-gray-600`    | `#8a8a8b` | sama | -             |
| `--gx-color-dark-gray-700`    | `#9e9e9e` | sama | -             |
| `--gx-color-dark-gray-800`    | `#b0b0b1` | sama | -             |
| `--gx-color-dark-gray-900`    | `#bababa` | sama | -             |
| `--gx-color-dark-tint-100`    | `#fefae6` | sama | -             |
| `--gx-color-dark-tint-200`    | `#fde999` | sama | -             |
| `--gx-color-dark-tint-300`    | `#fbd94d` | sama | -             |
| `--gx-color-dark-tint-400`    | `#f9c900` | sama | -             |
| `--gx-color-dark-tint-500`    | `#ae8d00` | sama | -             |
| `--gx-color-dark-tint-600`    | `#322800` | sama | -             |
| `--gx-color-dark-blue-100`    | `#eceffd` | sama | -             |
| `--gx-color-dark-blue-200`    | `#c3ccf7` | sama | -             |
| `--gx-color-dark-blue-300`    | `#a6b4f4` | sama | -             |
| `--gx-color-dark-blue-400`    | `#7d92ee` | sama | -             |
| `--gx-color-dark-blue-500`    | `#647deb` | sama | -             |
| `--gx-color-dark-blue-600`    | `#3d5ce6` | sama | -             |
| `--gx-color-dark-base-body`   | `#181819` | sama | -             |
| `--gx-color-dark-base-text`   | `#f1f1f3` | sama | -             |
| `--gx-color-dark-base-border` | `#262626` | sama | -             |

### `font`

| Token                          | Light                                                                         | Dark | Dipakai untuk                          |
| ------------------------------ | ----------------------------------------------------------------------------- | ---- | -------------------------------------- |
| `--gx-font-family-inter`       | `Inter`                                                                       | sama | Font utama GX ONE (gx-core-theme)      |
| `--gx-font-family-mono-system` | `ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace` | sama | Font monospace sistem, tanpa font baru |
| `--gx-font-weight-400`         | `400`                                                                         | sama | -                                      |
| `--gx-font-weight-500`         | `500`                                                                         | sama | -                                      |
| `--gx-font-weight-600`         | `600`                                                                         | sama | -                                      |
