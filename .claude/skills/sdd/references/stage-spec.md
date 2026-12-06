# Tahap: Spec Baru (`new <scope> <brief>`)

Spec menjawab **apa** dan **kenapa**. Tidak ada nama file kode dan tidak ada kode di tahap ini.

## Langkah

1. **Cek scope.** `<scope>` kebab-case, sama dengan nama branch `feature/<scope>`. Cari folder `docs/specs/NNN-<scope>/`:
    - Belum ada → lanjut.
    - Ada dan berstatus `Coming Soon` → spec diperluas di folder yang sama: isi ulang `spec.md` dari template lengkap, pindahkan isi lama yang masih berlaku, catat perubahannya di Decision Log.
    - Ada dengan status lain → berhenti dan tanya user (mungkin yang dimaksud `change`).
2. **Nomor folder**: nomor terbesar di `docs/specs/` + 1, tiga digit. `000` dicadangkan.
3. **Pilih pattern** dengan [pattern/README.md](../templates/pattern/README.md). Jika brief belum cukup, tanyakan Pertanyaan Penentu berurutan. Baca file pattern terpilih (dan pattern pendukung jika ada).
4. **Buat folder** dan salin `templates/feature/spec.md`, `plan.md`, `tasks.md`. `plan.md` dan `tasks.md` dibiarkan berisi template sampai tahapnya.
5. **Baca general spec** bagian terkait (`docs/general-specs/<service>-general-spec.md`) dan isi meta **General spec**. Jika belum ada, tulis `Belum ada`. Perbedaan dengan brief dilaporkan, tidak disesuaikan diam-diam.
6. **Isi spec** dari brief dan pertanyaan wajib pattern. Bagian yang tidak relevan dihapus atau ditulis "Tidak ada". Yang belum jelas masuk **Pertanyaan Terbuka**; asumsi yang terpaksa diambil ditandai `(asumsi)`. Acceptance criteria ditulis Given/When/Then dan bisa dicek.
7. **Meta**: `Status` = `Draft` jika masih ada pertanyaan terbuka, `Review` jika tidak; `Dibuat` = tanggal hari ini; `Branch` = `feature/<scope>`.
8. **Format** file dengan `npx prettier --write <file>`.
9. **Laporkan dan berhenti**: ringkasan spec, pattern yang dipilih, pertanyaan terbuka, perbedaan dengan general spec. Tawarkan membuat branch `feature/<scope>` (hook gerbang membaca nama branch ini).

Setelah user menjawab pertanyaan dan menyetujui, ubah `Status` spec menjadi `Approved`.

## Pattern `coming-soon`

Spec cukup berisi bagian yang diminta pattern `coming-soon`. `Status` dan `Visibility` = `Coming Soon`. Placeholder (path, route, menu, `PageComingSoonLayout`) boleh langsung dipasang tanpa plan, mengikuti pattern itu dan skill `gx-coding` (`page.md` §1).
