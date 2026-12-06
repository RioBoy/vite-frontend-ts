# Pattern: coming-soon

Menu dan route sudah diperlukan, tetapi susunan halaman belum diputuskan, desain belum ada, atau API belum siap. Halaman diisi placeholder `PageComingSoonLayout` supaya navigasi bisa dipasang tanpa menebak isi.

**Contoh nyata:** Batch Invoice Generator dan e-Faktur (billing).

```tsx
import PageComingSoonLayout from '@/component/layout/PageComingSoon.layout'

const BatchInvoiceGeneratorPage = () => {
    return <PageComingSoonLayout />
}

export default BatchInvoiceGeneratorPage
```

## Komponen Standar

| Kebutuhan   | Komponen                                                                                         |
| ----------- | ------------------------------------------------------------------------------------------------ |
| Placeholder | `PageComingSoonLayout` (`component/layout/PageComingSoon.layout.tsx`)                            |
| Route       | `SuspenseLayout` di `App.tsx` (`.claude/skills/gx-coding/references/page.md` bagian 1c)          |
| Menu        | `component/layout/_menu/Main.menu.tsx` (`.claude/skills/gx-coding/references/page.md` bagian 1d) |

## Spec Versi Ringan

Untuk pattern ini, `spec.md` cukup berisi bagian berikut; bagian lain diisi "Belum ditentukan".

| Bagian spec              | Isi                                                                                                                          |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Meta                     | Status `Coming Soon`, Visibility `Coming Soon`                                                                               |
| 1. Latar Belakang        | Tujuan fitur sejauh yang diketahui + **alasan belum dikerjakan** (desain belum ada / API belum siap / alur belum diputuskan) |
| 3. Entry Point dan Akses | URL, posisi menu, judul navbar, permission (atau `isCheckPermission={false}` dulu)                                           |
| 12. Pertanyaan Terbuka   | Pertanyaan penentu struktur di bawah                                                                                         |

`plan.md` tidak perlu dibuat. `tasks.md` cukup empat task:

-   [ ] **T1** — `path/<fitur>.path.ts`
-   [ ] **T2** — `page/<fitur>/<Fitur>.page.tsx` yang merender `PageComingSoonLayout`
-   [ ] **T3** — Route di `App.tsx` dengan `SuspenseLayout`
-   [ ] **T4** — Menu di `Main.menu.tsx`, lalu `npx tsc -p tsconfig.app.json --noEmit` dan `npm run build`

## Pertanyaan Penentu Struktur

Salin ke spec bagian 12. Boleh belum terjawab.

| No  | Pertanyaan                                                                    | Jika "ya"          |
| --- | ----------------------------------------------------------------------------- | ------------------ |
| 1   | Apakah halaman menampilkan **banyak data** yang perlu dicari atau difilter?   | `list-page`        |
| 2   | Apakah pengguna **mengisi atau mengubah data** lewat form yang cukup panjang? | `form-page`        |
| 3   | Apakah ini **data referensi atau konfigurasi** kecil?                         | `setting-tab-crud` |
| 4   | Apakah pengguna **memproses banyak data sekaligus**?                          | `batch-action`     |
| 5   | Data apa yang dibutuhkan dan dari service backend mana?                       | Kontrak API        |

## Naik Kelas ke Spec Lengkap

Setelah pertanyaan penentu terjawab:

1. Tulis ulang `spec.md` di folder yang sama memakai pattern terpilih. Pindahkan isi lama ke Decision Log ("Dari coming-soon menjadi `<pattern>`, karena ...").
2. Ubah Status ke `Draft`. Visibility tetap `Coming Soon` sampai implementasi selesai.
3. Buat `plan.md` dan `tasks.md` seperti biasa. Path, route, dan menu yang sudah ada dipakai ulang; task cukup mengganti isi page.

## Bedanya dengan Hidden

|                | Coming Soon                | Hidden                                                                          |
| -------------- | -------------------------- | ------------------------------------------------------------------------------- |
| Halaman        | Belum dibuat (placeholder) | Sudah dibuat                                                                    |
| Route dan menu | Aktif                      | Di-comment sementara dengan tanda komentar (mis. `// Payment hidden sementara`) |
| Pattern        | `coming-soon`              | Pattern asli fitur, Visibility `Hidden`                                         |
