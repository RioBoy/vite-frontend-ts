# Tahap: Plan (`plan <NNN>`)

Plan menjawab **bagaimana** spec dipetakan ke struktur `src/`. Prasyarat: spec `Approved`. Jika belum, berhenti dan sebutkan statusnya.

## Langkah

1. Baca `spec.md` (termasuk Decision Log), file pattern, dan fitur terkait di meta.
2. Panggil skill `gx-coding` dan baca reference sesuai jenis halaman di tabel routing. Untuk pilihan komponen dan wadah, baca skill `design-system`.
3. Cek kode yang sudah ada: komponen, hook, store, dan API yang bisa dipakai ulang. Untuk setiap komponen shared yang akan diubah, grep pemakaiannya ([principles.md](principles.md) bagian 3).
4. Isi `plan.md` dari template:
    - **File Map**: setiap file dengan tanda `baru`/`ubah`, path relatif `src/`.
    - **Mapping Aturan Bisnis**: setiap aturan di spec bagian 7 → file dan fungsi yang menanganinya.
    - **Dampak Komponen Shared**: hasil grep dan cara menjaga perilaku lama, atau "Tidak ada".
    - **Dokumentasi yang Perlu Diperbarui**: mis. `000-project/product.md`, `gx-coding/references/catalog.md` jika ada komponen generik baru.
5. Meta: `Status` = `Review`, `Dibuat` = hari ini. Format file.
6. **Laporkan dan berhenti**: ringkasan pendekatan, file baru/ubah, risiko, dan pertanyaan. Jangan menulis kode.

Setelah disetujui, ubah `Status` plan menjadi `Approved`.
