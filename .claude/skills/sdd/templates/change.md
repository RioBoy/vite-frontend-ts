# Change: <Judul Singkat>

| Meta    |                                                                   |
| ------- | ----------------------------------------------------------------- |
| Fitur   | `NNN-<scope>`                                                     |
| Tanggal | YYYY-MM-DD                                                        |
| Sumber  | Feedback meeting / Bug / Perubahan API / Review / Permintaan user |
| Status  | Draft                                                             |

> Dipakai untuk iterasi pada fitur yang sudah ada (biasanya sudah `Done`). Simpan di `docs/specs/NNN-<scope>/change/YYYY-MM-DD-<slug>.md`.
> Perubahan besar yang mengubah pattern atau alur utama sebaiknya dijadikan spec fitur baru.

## 1. Latar Belakang

<!-- Apa yang terjadi / diminta. Kutip feedback atau langkah reproduksi bug. -->

## 2. Sebelum dan Sesudah

| Aspek | Sebelum | Sesudah |
| ----- | ------- | ------- |
|       |         |         |

## 3. Acceptance Criteria

-   [ ] **AC1** — Given <kondisi>, When <aksi>, Then <hasil>.

## 4. File Terdampak

| File (relatif `src/`) | Perubahan |
| --------------------- | --------- |
|                       |           |

Dampak komponen shared (lihat `.claude/skills/sdd/references/principles.md` bagian 3): <!-- "Tidak ada" atau rinciannya -->

## 5. Tasks

-   [ ] **C1** —
-   [ ] **C2** — `npx tsc -p tsconfig.app.json --noEmit` dan `npm run build` lulus
-   [ ] **C3** — Catat keputusan di Decision Log `spec.md` jika mengubah perilaku yang tertulis di spec
-   [ ] **C4** — Cek pemicu dokumen domain (`.claude/skills/sdd/references/principles.md` bagian 5)

## 6. Pertanyaan Terbuka

-   [ ]
