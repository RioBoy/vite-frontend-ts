# Tahap: Change (`change <NNN> <ringkasan>`)

Iterasi pada fitur yang sudah ada (biasanya `Done`): feedback meeting, bug, perubahan API, review. `spec.md` lama **tidak** diedit, kecuali Decision Log.

## Langkah

1. Baca `spec.md`, `plan.md`, dan change sebelumnya di `change/`.
2. Jika perubahan mengubah pattern atau alur utama, usulkan spec fitur baru (`new`) dan tanya user.
3. Salin [change.md](../templates/change.md) ke `docs/specs/NNN-<scope>/change/YYYY-MM-DD-<slug>.md`.
4. Isi latar belakang (kutip feedback atau langkah reproduksi bug), tabel sebelum/sesudah, acceptance criteria, file terdampak (relatif `src/`), dan dampak komponen shared ([principles.md](principles.md) bagian 3). Pertanyaan yang belum jelas masuk Pertanyaan Terbuka.
5. Tasks `C1`, `C2`, ... dengan task verifikasi dan penutup dari template dipertahankan.
6. Meta `Status` = `Review`, format file. **Laporkan dan berhenti.**

Setelah disetujui, ubah `Status` change menjadi `Approved`, lalu kerjakan task yang disetujui seperti [stage-implement.md](stage-implement.md) (status change `In Progress` saat mulai). Setelah semua task selesai dan terverifikasi:

-   `Status` change = `Done`.
-   Jika perilaku yang tertulis di spec berubah, catat di Decision Log `spec.md` dengan rujukan ke file change.
-   Cek pemicu dokumen domain ([principles.md](principles.md) bagian 5).
