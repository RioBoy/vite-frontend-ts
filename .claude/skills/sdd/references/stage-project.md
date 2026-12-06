# Tahap: Spec Project (`project`)

Mengisi `docs/specs/000-project/product.md` dan `architecture.md`. Prasyarat: project sudah diinisialisasi (skill `init-service`).

## Langkah

1. Jika file belum ada, salin dari [templates/project/](../templates/project/).
2. **Baca general spec** (`docs/general-specs/<service>-general-spec.md`). Tujuan, scope, role, dan daftar fitur di `product.md` diturunkan dari sana ([principles.md](principles.md) bagian 1 poin 6). Jika belum ada, tulis `Belum ada` di meta dan isi dari brief user.
3. **Architecture** hanya mencatat nilai khusus service ini (bagian template: identitas service, backend yang dipakai, role dan permission, menu sidebar, store data referensi, keputusan arsitektur). Ambil dari `docs/specs/000-project/bootstrap.md`, `vite.config.ts`, `.env*`, dan `src/config/env.config.ts`, bukan dari ingatan.
4. Yang belum jelas atau berbeda dengan general spec masuk Pertanyaan Terbuka.
5. Meta `Status` = `Review`, `Diperbarui` = hari ini. Format file. **Laporkan dan berhenti.**

Setelah disetujui, ubah `Status` menjadi `Approved`. Daftar fitur di `product.md` menjadi sumber nomor dan scope untuk tahap `new`.
