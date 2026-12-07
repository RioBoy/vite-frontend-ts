# CLAUDE.md

Boilerplate **GX ONE** (React 19 + TypeScript + Vite), varian **micro-frontend** (branch `mfe`): di-expose lewat Module Federation (`src/ShareApp.tsx`) dan dimuat base app GX ONE di `VITE_ROUTE_APP/*`; login sendiri hanya saat development. Varian standalone ada di branch `master` (lihat `docs/ai-assisted.md` bagian _Sumber Boilerplate_). Dipakai sebagai titik awal service baru. Kata `customer` di beberapa file adalah contoh nama service yang harus diganti (lihat `README.md` root, bagian _Service Naming Convention_).

## Langkah 0: Inisialisasi Service

Project **belum diinisialisasi** jika `package.json` → `name` masih `vite-frontend-ts`, `VITE_STYLE_THEME_MODE` di `.env` masih `customer`, atau `docs/specs/000-project/bootstrap.md` berstatus `Belum diinisialisasi`.

Jika belum, atau status bootstrap `Menunggu instalasi`, **jalankan skill `init-service` sebelum mengerjakan apa pun** (pertanyaan, checklist, instalasi, build, dan link preview ada di sana).

## Dokumentasi

Aturan inti kode ada di `.claude/rules/core.md` (selalu termuat). Detail dan prosedur lain berbentuk skill di `.claude/skills/`; katalog lengkapnya (fungsi, perintah, boleh diedit atau tidak, hook) ada di `docs/ai-assisted.md`. Skill wajib dipanggil pada kondisi berikut:

| Skill              | Wajib dipanggil saat                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| `init-service`     | Project belum diinisialisasi (lihat Langkah 0), sebelum pekerjaan lain                                 |
| `gx-coding`        | Sebelum membuat atau mengubah kode di `src/`                                                           |
| `design-system`    | Memilih komponen, wadah, atau styling (salinan, jangan diedit)                                         |
| `sdd`              | Semua pekerjaan fitur: spec, review, plan, tasks, implementasi task, done, change, status, 000-project |
| `sync-boilerplate` | Hanya jika user mengetik `/sync-boilerplate`. Update dari boilerplate **tidak** dilakukan dengan reset |
| `adopt-existing`   | Hanya jika user mengetik `/adopt-existing` (adopsi project lama ke boilerplate, bertahap per step)     |

Dokumen lain:

| File                                           | Kapan dibaca                                                        |
| ---------------------------------------------- | ------------------------------------------------------------------- |
| `docs/README.md`                               | Index dokumentasi, entry point, script, env, checklist project baru |
| `docs/specs/README.md`                         | Ringkasan SDD untuk developer: struktur folder, status, perintah    |
| `docs/general-specs/README.md`                 | Aturan memakai general spec (PRD bersama BE, FE, mobile)            |
| `docs/general-specs/<service>-general-spec.md` | Rujukan saat menyusun `product.md` dan `spec.md`. **Read-only**     |

## Spec-Driven Development

Fitur dikerjakan lewat `docs/specs/NNN-<scope>/` (spec → plan → tasks) dengan skill `sdd`. Aturan gerbang berikut berlaku walaupun skill belum dipanggil:

-   Jangan menulis kode di `src/` sebelum plan fitur berstatus `Approved`, kecuali placeholder pattern `coming-soon` atau perbaikan yang diminta langsung.
-   Kerjakan hanya task yang nomornya disetujui user.
-   Fitur yang sudah `Done` diubah lewat file `change/`, bukan dengan mengedit `spec.md` lama.
-   Hook `.claude/hooks/sdd-gate.mjs` meminta konfirmasi user jika `src/` diubah di branch `feature/<scope>` tanpa plan `Approved`. Jangan mengakalinya.

## Commands

```bash
npm run dev       # port 7000
npm run lint      # --max-warnings 0
npm run format    # prettier seluruh project (hindari; format per file, lihat Pengingat Utama)
npm run build     # tsc -b && vite build
npm run check:standard   # checker standar GX01–GX18 (-- --changed, -- --path <folder>, -- --json)
```

Tidak ada test runner. Verifikasi perubahan dengan `npx tsc -p tsconfig.app.json --noEmit`, `npm run build`, dan `npm run check:standard -- --changed`. Jika `docs/standard-exceptions.md` ada, baca sebelum audit atau rewrite kode; pengecualian standar hanya lewat file itu. Lint seluruh project belum bersih (masih ada `any` dan warning lama), jadi pastikan file yang diubah tidak menambah masalah lint baru. Pengecualian: warning `react-hooks/exhaustive-deps` dari `useEffect` dibiarkan (lihat Pengingat Utama).

## Pengingat Utama

Aturan yang paling sering terlewat (Prettier per file, tanpa `memo`/`useMemo`/`useCallback`, tanpa `eslint-disable`, tanpa inline style, `className*`, `actions`) ada di `.claude/rules/core.md`, yang selalu termuat. Jangan menyalinnya ke sini.

Aturan baru yang terbukti sering dilanggar ditambahkan ke `core.md` sebagai satu baris, dengan syarat aturan lengkapnya ada di reference skill `gx-coding` (reference tetap jadi sumber). Jika aturan di reference berubah, baris di `core.md` ikut diperbarui.

## Git

-   Jangan commit atau push kecuali diminta.
-   Branch: `feature/<scope>`, dengan `<scope>` sama dengan nama folder spec tanpa nomor. Commit: Conventional Commits dengan scope fitur, mis. `feat(auth): ...`, `fix(store): ...`, `docs: ...`, `chore: ...`.
