# Step 3: Kode Inti dan Baseline

**Tujuan:** kode inti mengikuti boilerplate, nama lama diganti, baseline checker disepakati, dan urutan fitur ditetapkan. Kode fitur (`src/page/`) belum di-rewrite, kecuali pemakaian nama yang ikut di-rename.

## Langkah

1. **Kode inti** (kategori E `sync-boilerplate`, dari hasil Step 1): merge per file. Isi khusus project (konfigurasi, konstanta, komponen tambahan) digabung, bukan dibuang. Komponen shared yang berubah perilaku: cari semua pemakaiannya dulu (`sdd` principles bagian 3) dan utamakan prop opsional dengan default perilaku lama.
2. **Nama lama** (`docs/legacy-names.md`, temuan GX12): ganti nama dan **semua pemakaiannya** sekaligus. Verifikasi dengan grep sampai nama lama tidak tersisa.
3. **Verifikasi**: `npx tsc -p tsconfig.app.json --noEmit`, `npm run build`, `npm run lint` (tidak boleh menambah masalah dibanding Step 1), `npm run check:standard`. Isi tabel Baseline kolom Step 3.
4. **Usulan pengecualian**: kelompokkan sisa temuan checker per kode aturan dan per folder. Pisahkan yang memang khusus project (calon pengecualian, dengan alasan) dari yang harus diperbaiki di Step 4. Ajukan baris untuk `docs/standard-exceptions.md`, **jangan diterapkan sebelum disetujui**.
5. **Urutan fitur**: dari audit Step 1, usulkan urutan Step 4 (dependensi ke fitur lain paling sedikit dan ukuran kecil dulu). Isi kolom Urutan dan Scope spec di tabel Fitur.

## Laporan

File inti yang di-merge (dan yang sengaja berbeda), rename yang dilakukan, angka baseline, usulan pengecualian, dan usulan urutan fitur. Step 3 = `Menunggu jawaban`. Setelah disetujui: terapkan pengecualian, tunjukkan jumlah temuan tersisa, Step 3 = `Selesai`. Berhenti.
