---
name: adopt-existing
description: Adopsi project FE GX ONE yang sudah berjalan (bukan clone baru) ke standar boilerplate dan alur full AI-assisted, bertahap per step dengan status tersimpan di docs/specs/000-project/adoption.md. Hanya dijalankan jika user mengetik /adopt-existing.
disable-model-invocation: true
argument-hint: '[<path atau URL boilerplate> | feature <scope> | status]'
---

# Adopsi Project Existing

Membawa project yang sudah berjalan ke struktur, aturan, dan alur kerja boilerplate tanpa mengubah perilaku aplikasi. Padanan panduan BE "Steps for Rewriting Standard Code". Satu panggilan = satu step (Step 4: satu fitur), lalu **berhenti** untuk direview dan di-commit user.

## Prinsip

1. **Kontrak luar tidak berubah**: URL route, nama federation, nama service, env, key localStorage, payload dan response API, tampilan. Jika harus berubah, tanya dulu.
2. Kerja di branch `task/rewrite-standard-code`. Jangan di `master`/`staging`/`development`. Branch ini bukan `feature/*`, jadi hook gerbang SDD tidak aktif selama adopsi.
3. Setiap step berhenti dengan laporan dan pertanyaan. User me-review dan meminta commit per step (atau per fitur di Step 4), supaya mudah diperiksa dan di-rollback.
4. Gunakan ulang perkakas yang ada, jangan menulis ulang prosedurnya: kategori file dan langkah sinkron dari skill `sync-boilerplate`, template dan tahap dari skill `sdd` (`reverse`, `change`), aturan kode dari `gx-coding`, checker `npm run check:standard`.
5. Folder/file khusus project yang disebut user di Step 1 tidak disentuh kecuali diminta.
6. Jika konteks sudah dipadatkan, baca ulang `CLAUDE.md`, file status, dan `docs/standard-exceptions.md` sebelum lanjut.

## Alur Pemanggilan

1. Baca `docs/specs/000-project/adoption.md`.
    - Belum ada → ini panggilan pertama: cek branch (harus `task/rewrite-standard-code`; jika belum, tawarkan membuatnya), cek remote `boilerplate` (tambahkan dan fetch seperti langkah 1 `sync-boilerplate`), salin [templates/adoption.md](templates/adoption.md) ke `docs/specs/000-project/adoption.md`, isi meta, lalu jalankan Step 1.
    - Sudah ada → ambil step pertama yang belum `Selesai`.
2. Argumen:
    - `feature <scope>` → jalankan Step 4 untuk fitur itu (harus sudah ada di tabel fitur).
    - `status` → tampilkan ringkasan file status, jangan mengubah apa pun.
3. Baca reference step tersebut, kerjakan, perbarui file status (checklist, keputusan, tabel fitur), lalu laporkan dan berhenti.

| Step | Reference                                                     | Mengubah `src/`?                 |
| ---- | ------------------------------------------------------------- | -------------------------------- |
| 1    | [step-1-audit.md](references/step-1-audit.md)                 | Tidak (read-only)                |
| 2    | [step-2-setup-ai.md](references/step-2-setup-ai.md)           | Tidak                            |
| 3    | [step-3-core-baseline.md](references/step-3-core-baseline.md) | Ya: kode inti dan nama lama saja |
| 4    | [step-4-feature.md](references/step-4-feature.md)             | Ya: satu fitur per panggilan     |
| 5    | [step-5-closing.md](references/step-5-closing.md)             | Tidak, kecuali perbaikan akhir   |

## Status Step

`Belum` → `Berjalan` → `Menunggu jawaban` (ada pertanyaan keputusan) → `Selesai`. Status fitur di Step 4: `Belum` → `Reverse spec` → `Change Review` → `Change Approved` → `Selesai` (atau `Dilewati` dengan alasan).

Setelah Step 5 selesai, isi meta `Status` file adopsi = `Selesai`. Sejak itu project mengikuti alur normal: fitur lewat skill `sdd`, update lewat `/sync-boilerplate`.
