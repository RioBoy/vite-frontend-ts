# Step 4: Rewrite per Fitur

**Tujuan:** satu fitur per panggilan ditulis ulang ke standar, dengan spec yang tercatat. Ambil fitur berikutnya dari tabel Fitur (status bukan `Selesai`/`Dilewati`), atau fitur dari argumen `feature <scope>`.

## Langkah

1. **Reverse spec**: jalankan tahap `reverse <scope>` skill `sdd`. Hasilnya `docs/specs/NNN-<scope>/` berstatus `Done` beserta temuan standar di Decision Log. Status fitur = `Reverse spec`. Jika ada pertanyaan terbuka yang memengaruhi rewrite, tanya dulu.
2. **Audit fitur**: `npm run check:standard -- --path src/page/<fitur>` ditambah audit `gx-coding` (tabel routing sesuai jenis halaman) dan `composition.md` §5 untuk hal yang tidak bisa dicek mekanis. Hormati `docs/standard-exceptions.md`.
3. **Change**: jalankan tahap `change <NNN> rewrite standar` skill `sdd`, dengan file `change/YYYY-MM-DD-rewrite-standar.md` berisi:
    - Sebelum/sesudah per temuan, file terdampak, dan task `C1…`.
    - Acceptance criteria utama: **perilaku, URL, tampilan, dan payload API tidak berubah**, ditambah checker bersih untuk folder fitur.
    - Status fitur = `Change Review`. Berhenti dan tunggu persetujuan.
4. Setelah disetujui (`Change Approved`), kerjakan task seperti tahap implementasi `sdd`: panggil `gx-coding`, format setiap file, jalankan verifikasi per kelompok task.
5. **Verifikasi**:
    - `npx tsc -p tsconfig.app.json --noEmit` dan `npm run build` lulus.
    - `npm run lint` tidak menambah masalah pada file yang diubah.
    - `npm run check:standard -- --path src/page/<fitur>` tanpa error (warning dilaporkan).
    - **Checklist uji manual di browser** untuk user: halaman, aksi utama, form, filter, modal/off-canvas yang tersentuh, dengan URL `http://localhost:<port>/<service>/...`.
6. Change = `Done`, status fitur = `Selesai`, isi kolom Change di tabel Fitur. Sarankan commit `refactor(<scope>): rewrite to boilerplate standard` (jangan commit sebelum diminta).

## Laporan

Ringkasan perubahan, hasil verifikasi apa adanya, checklist uji manual, temuan yang tersisa (warning atau yang dijadikan pengecualian), dan fitur berikutnya. Berhenti. Step 4 = `Selesai` jika semua fitur `Selesai`/`Dilewati`.
