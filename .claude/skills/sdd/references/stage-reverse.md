# Tahap: Reverse Spec (`reverse <scope>`)

Menulis spec, plan, dan tasks **mundur dari kode** untuk fitur yang sudah ada tetapi belum punya spec (fitur lama, atau project yang diadopsi ke boilerplate). Tahap ini **read-only terhadap `src/`**: kode tidak diubah, termasuk pelanggaran standar yang ditemukan.

Contoh hasil: `docs/specs/001-example-test/` (ditulis mundur dari `src/page/example/test/`).

## Langkah

1. **Tentukan cakupan fitur**: folder `src/page/<fitur>/`, path di `src/path/`, route di `App.tsx`, menu di `component/layout/_menu/`, API dan endpoint di `service/api/`, store, dan komponen `common/` yang hanya dipakai fitur ini. Jika batas fitur tidak jelas (satu folder berisi beberapa fitur, atau satu fitur tersebar), tanya user dulu.
2. **Cek scope**: `<scope>` kebab-case, biasanya dari nama folder fitur. Jika folder `docs/specs/NNN-<scope>/` sudah ada, berhenti dan tanya (mungkin yang dimaksud `change`). Nomor folder = nomor terbesar + 1.
3. **Baca kodenya** sampai bisa menjawab template: tampilan dan state, aksi, form, aturan bisnis, kontrak API (method, endpoint, payload, response dari kode), permission, edge case yang ditangani. Untuk fitur besar, baca per container/tab.
4. **Tentukan pattern** yang paling mendekati dari [pattern/README.md](../templates/pattern/README.md).
5. **Salin template** `templates/feature/spec.md`, `plan.md`, `tasks.md`, lalu isi:
    - **spec.md**: perilaku yang ada sekarang, bukan perilaku ideal. Acceptance criteria ditulis dari perilaku kode. Yang tidak bisa dipastikan dari kode (alasan bisnis, siapa pemakainya) masuk Pertanyaan Terbuka. General spec dibaca seperti tahap `new`; perbedaannya dilaporkan.
    - **plan.md**: File Map berisi file yang **sudah ada** (kolom Baru/Ubah diisi `ada`). Tambahkan catatan "Plan ini ditulis mundur dari kode" di bawah meta.
    - **tasks.md**: task per kelompok file, semua dicentang `[x]`, dengan catatan "ditulis mundur dari kode, tidak dikerjakan ulang".
    - Meta: `Status` spec, plan, tasks = `Done`; `Dibuat` = hari ini; `Visibility` sesuai kondisi route dan menu sekarang.
6. **Catat temuan standar** tanpa memperbaiki: jalankan `npm run check:standard -- --path src/page/<fitur>` dan cocokkan dengan skill `gx-coding`. Tulis ringkasannya di **Decision Log** spec ("Temuan standar saat reverse spec: ...") sebagai bahan change berikutnya.
7. Perbarui daftar fitur di `docs/specs/000-project/product.md` jika ada. Format file.
8. **Laporkan dan berhenti**: ringkasan fitur, pertanyaan terbuka, temuan standar beserta jumlahnya, dan tawarkan `change <NNN> rewrite standar` jika ada temuan.

Perubahan kode setelah reverse spec selalu lewat [stage-change.md](stage-change.md), karena fitur sudah berstatus `Done`.
