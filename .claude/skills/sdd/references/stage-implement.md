# Tahap: Implementasi (`do <NNN> <nomor>`)

Prasyarat: plan `Approved`/`In Progress`. Kerjakan **hanya** nomor yang disetujui user; jika nomor tidak disebut, tanyakan dulu.

## Langkah

1. Saat task pertama dimulai, ubah `Status` spec dan plan menjadi `In Progress`.
2. Panggil skill `gx-coding` dan baca reference sesuai jenis task (tabel routing). Untuk komponen, cek skill `design-system`.
3. Untuk task yang menyentuh banyak file atau mengubah perilaku, tampilkan daftar file dan perubahannya dulu ([principles.md](principles.md) bagian 1 poin 4).
4. Kerjakan task sesuai `plan.md`. Jika spec atau plan ternyata tidak cukup jelas atau perlu diubah, berhenti dan tanya; keputusan dicatat di Decision Log spec dan plan diperbarui.
5. Komponen shared hanya diubah sesuai Dampak Komponen Shared di plan ([principles.md](principles.md) bagian 3).
6. Format setiap file yang diedit (`npx prettier --write <file>`), lalu jalankan verifikasi task. Minimal `npx tsc -p tsconfig.app.json --noEmit` dan `npm run check:standard -- --changed` setelah sekelompok task.
7. Centang `[x]` hanya task yang verifikasinya lulus.
8. **Laporkan dan berhenti**: task selesai, hasil verifikasi apa adanya (tulis error jika gagal), task tersisa. Jangan commit kecuali diminta.

Hook `.claude/hooks/sdd-gate.mjs` meminta konfirmasi jika status belum mengizinkan. Jangan mengakalinya; perbaiki statusnya lewat tahap yang benar, atau minta persetujuan user.

Jika semua task sudah tercentang, lanjut ke [stage-done.md](stage-done.md).
