# Step 2: Pasang Perkakas AI

**Tujuan:** project memakai aturan, skill, hook, dan docs boilerplate. **`src/` belum diubah** di step ini.

## Langkah

1. Pakai **kategori file** dari skill `sync-boilerplate` (bagian Kategori File) sebagai daftar:
    - **A (generik)**: ambil dari boilerplate (`git checkout boilerplate/feature/ai-assisted -- <path>`), termasuk `check-standard.mjs`. Jika project sudah punya file dengan nama sama (mis. `.claude/settings.json` atau rule buatan sendiri), merge, jangan timpa; tanya jika ragu.
    - **B (diubah saat inisialisasi)**: `CLAUDE.md`, `README.md` root, `docs/README.md`. Ambil struktur dan aturan boilerplate, isi nama service, nama tampilan, dan port milik project. Instruksi khusus di `CLAUDE.md` lama project dipertahankan di bagian yang sesuai dan ditunjukkan ke user.
    - **C**: `gx-coding/references/catalog.md` dari boilerplate, lalu tambahkan komponen generik khusus project yang ditemukan di Step 1.
    - **D**: buat `docs/standard-exceptions.md` dari boilerplate (tabel kosong; diisi di Step 3), `docs/general-specs/<service>-general-spec.md` jika user menyediakan.
    - Script `check:standard` ditambahkan ke `package.json`.
2. **Status inisialisasi**: salin template `init-service` (`.claude/skills/init-service/templates/bootstrap.md`) ke `docs/specs/000-project/bootstrap.md`. Isi meta (nama service, tampilan, port, tanggal), `Status` = `Sudah diinisialisasi`, **Versi boilerplate** = `git rev-parse --short boilerplate/feature/ai-assisted`. Tambahkan catatan di bawah meta: "Project diadopsi lewat `adopt-existing`, bukan diinisialisasi dari clone." Checklist di bawahnya tidak dijalankan.
3. **000-project**: jalankan tahap `project` skill `sdd` (product dan architecture dari general spec dan kode yang ada). Berhenti di status `Review` seperti biasa.
4. Pastikan tidak ada file di `src/` yang berubah (`git status --short src`). Format file yang diubah.
5. Verifikasi: `npx tsc -p tsconfig.app.json --noEmit` dan `npm run build` sama dengan baseline Step 1 (step ini tidak boleh menambah error).

## Laporan

Daftar file per kategori (baru, di-merge, dilewati), bagian `CLAUDE.md` lama yang dipindahkan, hal yang sengaja berbeda dari boilerplate, dan pertanyaan product/architecture. Step 2 = `Selesai` setelah user setuju. Berhenti.
