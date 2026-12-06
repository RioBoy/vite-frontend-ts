# Step 1: Audit (read-only)

**Tujuan:** memetakan perbedaan project dengan boilerplate terbaru **tanpa mengubah file apa pun** selain file status adopsi.

## Langkah

1. **Persiapan perbandingan**: remote `boilerplate` sudah di-fetch. Cek apakah history sama: `git merge-base HEAD boilerplate/feature/ai-assisted`. Catat di meta (`History git sama`). Jika berbeda, perbandingan dilakukan per file (`git diff --no-index` atau `git show boilerplate/feature/ai-assisted:<path>`), bukan lewat diff sejak versi.
2. **Checker**: jika `check-standard.mjs` belum ada di project, ambil **sementara** ke root (skrip memindai `src/` relatif terhadap lokasinya): `git show boilerplate/feature/ai-assisted:check-standard.mjs > check-standard.mjs`, jalankan `node check-standard.mjs`, lalu hapus lagi. File permanennya dipasang di Step 2. Jika `docs/legacy-names.md` belum ada, GX12 tidak berjalan; cek nama lama secara manual dari `git show boilerplate/feature/ai-assisted:docs/legacy-names.md`.
3. **Audit per kelompok** (boleh memakai subagent paralel, satu per kelompok; masing-masing hanya membaca):

    | Kelompok              | Yang dibandingkan                                                                                                                                                                                                                                                  |
    | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
    | Perkakas AI dan docs  | `CLAUDE.md`, `.claude/` (rules, skills, hooks, settings), `docs/`, `check-standard.mjs`, script `check:standard` di `package.json`. Catat yang belum ada dan yang sudah ada tapi berbeda (milik project)                                                           |
    | Kode inti             | `hook/base`, `helper/base`, `config/base`, `service/api/_config.api.ts`, `store/_config.store.ts`, `context/`, `component/`, `common/`, `root/`, `route/`, `App.tsx`, `main.tsx`, `ShareApp.tsx`, `vite.config.ts`: belum ada, berbeda, atau diubah khusus project |
    | Penamaan dan struktur | Nama lama dari `docs/legacy-names.md`; folder/file di luar peta `gx-coding` (`folder-structure.md`)                                                                                                                                                                |
    | Fitur                 | Setiap folder `src/page/<fitur>/`: jumlah temuan checker (`--path`), pelanggaran `gx-coding` dan `composition.md` §5 yang tidak bisa dicek mekanis, ukuran (jumlah file), dependensi ke fitur lain                                                                 |
    | Kontrak luar          | Route dan prefix URL, nama federation (`vite.config.ts`), env yang dipakai, key localStorage, endpoint per service. Hanya dicatat                                                                                                                                  |

4. **Ukur baseline**: `npx tsc -p tsconfig.app.json --noEmit`, `npm run build`, `npm run lint`, dan checker. Catat angka di tabel Baseline kolom Step 1. Jika dependency belum terpasang, tanya user sebelum `npm install`.
5. **Isi file status**: kontrak luar, daftar fitur (tanpa urutan dulu) beserta temuan awal.

## Laporan

Tabel per kelompok (temuan, jumlah, contoh lokasi), lalu **daftar pertanyaan keputusan**:

-   Folder/file khusus project yang tidak boleh disentuh.
-   Kasus yang sengaja tidak mengikuti standar (calon `docs/standard-exceptions.md`).
-   Kode inti yang sudah diubah project: pertahankan, merge, atau ikut boilerplate.
-   General spec tersedia atau belum.
-   Fitur yang dilewati (mis. akan dihapus).

Step 1 = `Menunggu jawaban`. Setelah dijawab, tulis jawabannya di tabel Keputusan, Step 1 = `Selesai`. Berhenti.
