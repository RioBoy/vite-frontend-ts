---
name: sync-boilerplate
description: Sinkron aturan, skill, docs, dan CLAUDE.md dari boilerplate GX ONE ke project turunan tanpa reset, termasuk migrasi struktur lama dan audit kode setelah sinkron. Hanya dijalankan jika user mengetik /sync-boilerplate.
disable-model-invocation: true
argument-hint: '[audit]'
---

# Sinkron dari Boilerplate

Project mengambil **isi file** dari boilerplate (`boilerplate/<branch>`; URL repo dan `<branch>` per varian ada di `docs/ai-assisted.md` bagian _Sumber Boilerplate_), bukan history-nya: project baru dibuat dengan history bersih (README root, _Installation_ Step 0) dan project lama lewat skill `adopt-existing`. Sinkron tidak butuh history yang sama; cukup remote `boilerplate` dan **Versi boilerplate** di `bootstrap.md`. Update `.claude/`, `docs/`, dan `CLAUDE.md` diambil **tanpa reset** dan tanpa `git merge`/`git pull` dari boilerplate (itu akan membawa history boilerplate ke project). Argumen `audit` langsung ke langkah 7.

## Kategori File

| Kategori                    | File                                                                                                                                                                                                                                                                                                                                                                                     | Cara sinkron                                                                      |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| A. Generik                  | `.claude/rules/**`, `.claude/hooks/**`, `.claude/settings.json`, `.claude/skills/**` (kecuali `gx-coding/references/catalog.md`), `docs/specs/README.md`, `docs/ai-assisted.md`, `docs/general-specs/README.md`, `docs/theme-bootstrap6.md`, `check-standard.mjs`. Script `check:standard` di `package.json` di-merge seperti B. `skills/design-system/**` diambil utuh, jangan di-merge | Ambil dari boilerplate. Jika project pernah mengubah file ini, merge seperti B    |
| B. Diubah saat inisialisasi | `CLAUDE.md` (kalimat pembuka, port), `README.md` root (judul, port), `docs/README.md` (jika folder contoh dihapus)                                                                                                                                                                                                                                                                       | Merge: ambil aturan baru, pertahankan nama service, port, dan isi khusus project  |
| C. Generik tapi bertambah   | `.claude/skills/gx-coding/references/catalog.md`                                                                                                                                                                                                                                                                                                                                         | Merge per baris, jangan hapus komponen yang ditambahkan project                   |
| D. Milik project            | `docs/general-specs/<service>-general-spec.md`, `docs/specs/000-project/**`, `docs/specs/NNN-*/**`, `docs/standard-exceptions.md`, dokumen domain (`docs/<service>-feature.md`, `docs/glossary.md`, `docs/<domain>-logic.md`)                                                                                                                                                            | Jangan disentuh                                                                   |
| E. Kode `src/`              | File yang ikut berubah di boilerplate                                                                                                                                                                                                                                                                                                                                                    | Opsional, hanya jika user minta. Merge per file, karena kode project bisa berbeda |

## Langkah

0. **Cek working tree** dengan `git status --short`. Jika belum bersih, berhenti dan minta user commit (atau stash) dulu. `git checkout <ref> -- <file>` menimpa perubahan lokal tanpa bisa dibatalkan, dan hasil sinkron harus bisa dilihat terpisah lewat `git diff`.
1. Tentukan varian project, pastikan remote boilerplate benar, lalu fetch:

    - **Varian**: ada `src/ShareApp.tsx` atau plugin federation di `vite.config.ts` → `<branch>` = `mfe`; selain itu `master`. Sebutkan ke user varian yang terdeteksi.
    - **Remote**: `git remote get-url boilerplate`. Belum ada → `git remote add`. Masih ke repo lama (`arbimauday/boilerplate-vite-ts`) → tanya user, lalu `git remote set-url boilerplate <url>`. Repo lama tidak diperbarui lagi.

    ```bash
    git remote -v
    git remote add boilerplate https://github.com/RioBoy/vite-frontend-ts.git   # sekali saja (URL: docs/ai-assisted.md, Sumber Boilerplate)
    git fetch boilerplate <branch>
    ```

    - **Pindah dari repo lama**: **Versi boilerplate** di `bootstrap.md` adalah hash repo lama dan tidak ada di repo baru. Untuk sinkron pertama, perlakukan seperti versi `-` di langkah 2 (bandingkan per file), lalu di langkah 5 tulis hash dari repo baru.

2. Ambil **Versi boilerplate** dari meta `docs/specs/000-project/bootstrap.md`, lalu lihat perubahan sejak versi itu:

    ```bash
    git diff --stat <versi> boilerplate/<branch> -- .claude docs specs CLAUDE.md README.md
    ```

    - Versi masih `-` (project lama) → coba `git merge-base HEAD boilerplate/<branch>` (hanya ada jika project dulu di-clone beserta history boilerplate). Jika kosong, jangan menebak versi: bandingkan per file dengan `git diff HEAD boilerplate/<branch> -- <path>`, atau jika project belum pernah memakai struktur boilerplate, sarankan `/adopt-existing`.
    - Masih ada folder `specs/` di root atau `docs/coding-standard.md` → jalankan dulu [migrate-docs-to-claude.md](references/migrate-docs-to-claude.md).
    - Masih ada `.claude/rules/coding-standard.md` atau `.claude/rules/component/` → jalankan dulu [migrate-rules-to-skill.md](references/migrate-rules-to-skill.md).
    - Masih ada `docs/specs/_template/` atau `docs/specs/constitution.md` → jalankan dulu [migrate-specs-to-skill.md](references/migrate-specs-to-skill.md).
    - `package.json` masih berisi `react` ^18, `react-router-dom`, `bootstrap` ^5, atau `gx-core-theme`, atau project masih memakai `.eslintrc.cjs` → sinkron kategori A dulu, lalu tawarkan [migrate-stack-upgrade.md](references/migrate-stack-upgrade.md) (React 19, React Router 7, Vite 8, Bootstrap 6, ESLint 10; project yang hanya tertinggal ESLint cukup langkah 5). Ini perubahan kode `src/`, dikerjakan terpisah dan hanya setelah user setuju.

3. **Tampilkan ke user** daftar file yang berubah per kategori (A–E) beserta ringkasan perubahannya. Jangan menimpa atau merge sebelum disetujui.
4. Setelah disetujui:
    - A (tidak pernah diubah project): `git checkout boilerplate/<branch> -- <file>`.
    - A yang pernah diubah project, B, dan C: terapkan `git diff <versi> boilerplate/<branch> -- <file>` ke file project, pertahankan isi khusus project.
    - D: lewati.
5. Format file yang diubah (`npx prettier --write <file>`), lalu ubah **Versi boilerplate** di `bootstrap.md` menjadi `git rev-parse --short boilerplate/<branch>`.
6. Jangan commit kecuali diminta. Saran: `docs: sync docs dan specs dari boilerplate <hash>`.
7. **Audit kepatuhan kode** (tawarkan setelah sinkron, sebaiknya setelah di-commit):
    - Dari diff langkah 2, daftar aturan yang baru atau berubah.
    - Jalankan `npm run check:standard` (aturan GX01–GX18, menghormati `docs/standard-exceptions.md`), lalu cari pelanggaran aturan baru lain yang tidak bisa dicek mekanis (grep pola terkait, baca file relevan).
    - Tampilkan tabel **File → Aturan yang dilanggar → Usulan perbaikan → Spec terkait** (`docs/specs/NNN-<scope>` pemilik file, atau "tanpa spec").
    - **Jangan mengubah kode sebelum disetujui.** Fitur `Done` → tawarkan `change/YYYY-MM-DD-sync-standar.md` lewat skill `sdd`. Fitur `In Progress` → tawarkan memperbarui `plan.md` dan `tasks.md`.
    - Kerjakan hanya task yang disetujui, lalu verifikasi (`tsc`, `build`, `check:standard -- --changed`, lint file yang diubah).
