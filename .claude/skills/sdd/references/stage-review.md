# Tahap: Review (`review <NNN>`)

Review spec atau plan yang berstatus `Draft`/`Review`. Tahap ini **read-only**: jangan mengedit dokumen kecuali user meminta perbaikan.

## Spec

-   Semua bagian template terisi atau ditandai "Tidak ada"; pertanyaan wajib pattern terjawab.
-   Tidak menyebut nama file kode.
-   Sesuai general spec bagian yang dirujuk; perbedaan sudah dilaporkan atau tercatat di Decision Log.
-   Acceptance criteria bisa dicek (Given/When/Then) dan mencakup edge case penting.
-   Kontrak API (bagian 8) lengkap untuk setiap aksi: method, endpoint, payload, response, termasuk search/pagination.
-   Tidak bertentangan dengan [principles.md](principles.md) atau fitur lain (meta **Fitur terkait**).

## Plan

-   Setiap kebutuhan dan aturan bisnis di spec punya baris di File Map atau Mapping Aturan Bisnis.
-   Lokasi dan nama file mengikuti `.claude/rules/core.md` dan skill `gx-coding` (`folder-structure.md`, `coding-standard.md`).
-   Komponen yang sudah ada dipakai ulang (skill `design-system`, `gx-coding` → `catalog.md`) sebelum membuat yang baru.
-   Dampak Komponen Shared diisi sesuai [principles.md](principles.md) bagian 3 (hasil grep, bukan perkiraan).
-   Dokumen yang perlu diperbarui (bagian 8) sudah didaftar.

## Hasil

Tabel **Bagian → Masalah → Usulan**, diurutkan dari yang paling berpengaruh, lalu daftar pertanyaan untuk user. Berhenti. Setelah user menyetujui (dengan atau tanpa perbaikan), ubah `Status` dokumen yang direview menjadi `Approved`.
