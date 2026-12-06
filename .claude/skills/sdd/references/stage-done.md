# Tahap: Selesai (`done <NNN>`)

Prasyarat: semua task di `tasks.md` tercentang.

## Langkah

1. **Verifikasi** sesuai [principles.md](principles.md) bagian 6: `npx tsc -p tsconfig.app.json --noEmit`, `npm run build`, `npm run check:standard -- --changed` tanpa error, dan file yang diubah tidak menambah masalah lint baru. Laporkan hasilnya apa adanya.
2. **Acceptance criteria**: cek satu per satu terhadap kode. Yang butuh dicek di browser didaftar sebagai checklist uji manual untuk user.
3. Jika verifikasi gagal atau ada acceptance criteria yang belum terpenuhi, berhenti dan laporkan. Status tidak diubah.
4. Jika lulus:
    - `Status` spec, plan, dan tasks = `Done`.
    - Perbarui daftar fitur di `docs/specs/000-project/product.md`.
    - Perbarui dokumen di plan bagian 8.
5. **Dokumen domain**: cek pemicu fitur besar ([principles.md](principles.md) bagian 5). Jika terpenuhi, **tanya user** sebelum membuat dokumen dari [templates/docs/](../templates/docs/) atau mengubah dokumen domain yang sudah ada.
6. Jangan commit kecuali diminta. Saran pesan: `feat(<scope>): ...`.
