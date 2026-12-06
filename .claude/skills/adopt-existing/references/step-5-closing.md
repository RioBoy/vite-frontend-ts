# Step 5: Penutupan dan PR

**Tujuan:** seluruh project bersih terhadap standar (kecuali pengecualian yang disetujui) dan siap pull request.

## Langkah

1. `npm run check:standard` tanpa error. Laporkan sisa temuan apa adanya; **jangan menambah pengecualian tanpa persetujuan**.
2. **Checkout bersih**: salin hanya file yang ter-track (`git ls-files`) ke folder sementara di scratchpad, `npm install` di sana (tanya dulu), lalu jalankan `npx tsc -p tsconfig.app.json --noEmit`, `npm run build`, dan `npm run check:standard`. Ini memastikan tidak ada file lokal yang belum di-commit tetapi dibutuhkan.
3. Isi tabel Baseline kolom Step 5 dan bandingkan dengan Step 1.
4. Perbarui `README.md` root sesuai boilerplate; bagian khusus project tetap.
5. Tambahkan catatan adopsi di `docs/ai-assisted.md` milik project jika ada perkakas tambahan khusus project.
6. Jangan menjalankan server, migration, atau aksi ke backend tanpa bertanya. Jika perlu uji jalan, sebutkan port dan env yang dibutuhkan.
7. Meta `Status` file adopsi = `Selesai`.

## Laporan

Yang sudah diverifikasi dan yang belum (mis. uji manual di browser yang belum dilakukan user), perbandingan baseline Step 1 → Step 5, dan daftar commit per step/fitur. Setelah user setuju: commit di `task/rewrite-standard-code` dengan pesan per bagian, push, dan buat PR. **Jangan** ke `master`/`staging`/`development`. Berhenti.
