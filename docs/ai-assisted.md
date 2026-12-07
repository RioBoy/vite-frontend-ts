# AI-Assisted: Aturan, Skill, dan Hook

Peta semua perkakas Claude Code di project ini (aturan, skill, hook, dan checker standar). Dokumen ini satu-satunya daftar lengkap; file lain (`CLAUDE.md`, `docs/README.md`, `docs/specs/README.md`, `README.md` root) cukup merujuk ke sini.

## Cara Kerja

| Lapisan     | Lokasi                                          | Kapan dimuat                                                                                                       |
| ----------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Instruksi   | `CLAUDE.md`                                     | Selalu. Berisi deteksi inisialisasi, kapan skill wajib dipanggil, aturan gerbang SDD, git                          |
| Aturan inti | `.claude/rules/core.md`                         | Selalu. Aturan kode yang berlaku untuk semua file dan paling sering dilanggar                                      |
| Skill       | `.claude/skills/<nama>/`                        | Awal sesi hanya `name` + `description`. `SKILL.md` dimuat saat skill dipanggil, `references/` dibaca per kebutuhan |
| Checker     | `check-standard.mjs` (`npm run check:standard`) | Dijalankan manual, oleh skill (verifikasi, audit, adopsi), atau CI. Lihat bagian Checker Standar                   |
| Hook        | `.claude/hooks/`, `.claude/settings.json`       | Dijalankan Claude Code sebelum tool tertentu; bukan dibaca sebagai teks                                            |

Dengan pembagian ini, context sesi hanya berisi aturan yang relevan dengan tugasnya.

## Sumber Boilerplate

Satu-satunya tempat URL dan branch boilerplate dicatat. Skill dan dokumen lain menulis `boilerplate/<branch>` dan merujuk ke sini.

| Hal                   | Nilai                                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| Repo                  | `https://github.com/RioBoy/vite-frontend-ts.git` (sementara, sampai repo di organisasi `globalxtreme` ada) |
| `<branch>` standalone | `master`: aplikasi React standalone (login sendiri, route di root `/`)                                     |
| `<branch>` mfe        | `mfe`: micro-frontend (Module Federation, dimuat oleh base app GX ONE, route dengan prefix service)        |
| Repo lama (arsip)     | `https://github.com/arbimauday/boilerplate-vite-ts.git`, branch `feature/ai-assisted`. Tidak diperbarui    |

**Menentukan varian project**: ada `src/ShareApp.tsx` atau plugin federation di `vite.config.ts` → `mfe`; selain itu → `master`.

```bash
git remote add boilerplate https://github.com/RioBoy/vite-frontend-ts.git   # sekali saja
git fetch boilerplate <branch>
```

Project yang remote `boilerplate`-nya masih ke repo lama: `git remote set-url boilerplate <repo di atas>`. History kedua repo tidak tersambung, jadi **Versi boilerplate** lama tidak valid di repo baru; sinkron pertama dibandingkan per file (skill `sync-boilerplate`, langkah 1).

## Hubungan dengan Repo Boilerplate

Project hanya mengambil **isi file** dari boilerplate, bukan history git-nya:

| Jalur                        | Cara                                                                                                                               | History project                               |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Project baru                 | Clone `--depth 1`, catat `.boilerplate-version`, hapus `.git`, `git init` (README root _Installation_ Step 0), lalu `init-service` | Mulai dari commit inisialisasi sendiri        |
| Project lama                 | Remote `boilerplate` + `git checkout boilerplate/<branch> -- <path>` lewat `adopt-existing`                                        | Tetap; perubahan masuk sebagai commit project |
| Update berikutnya (keduanya) | `/sync-boilerplate`: `git diff <Versi boilerplate> boilerplate/<branch>` dan checkout per path                                     | Tetap; tidak ada merge                        |

-   **Versi boilerplate** di `docs/specs/000-project/bootstrap.md` adalah titik awal sinkron. Jangan dikosongkan.
-   `git fetch boilerplate` hanya menyimpan commit boilerplate di `.git` lokal; commit itu tidak masuk ke branch project dan tidak ikut ter-push.
-   **Jangan** `git merge` atau `git pull` dari remote `boilerplate`, karena itu membawa seluruh history boilerplate ke project.
-   Remote `origin` harus mengarah ke repo service, bukan ke repo boilerplate.

## Daftar Skill

| Skill              | Fungsi                                                                                          | Cara dipanggil                                                              | Diedit di project?                                               | Sinkron           |
| ------------------ | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------- | ----------------- |
| `gx-coding`        | Aturan menulis kode: penamaan, import, struktur folder, alur data, susunan halaman              | Otomatis sebelum membuat/mengubah kode di `src/`                            | Tidak, kecuali `references/catalog.md` (tambah komponen project) | A, `catalog.md` C |
| `design-system`    | Komponen + status, wadah, pola halaman, token `--gx-*`                                          | Otomatis saat memilih komponen atau styling                                 | **Tidak**. Salinan dari repo `gxone-design-system`               | A (ambil utuh)    |
| `sdd`              | Spec-Driven Development: spec → plan → tasks → implementasi → done, change                      | Otomatis saat membahas fitur, atau `/sdd <perintah>`                        | Tidak. Spec hasilnya disimpan di `docs/specs/`                   | A                 |
| `init-service`     | Inisialisasi service baru dari boilerplate                                                      | Otomatis saat project belum diinisialisasi, atau "inisialisasi project ini" | Tidak                                                            | A                 |
| `sync-boilerplate` | Sinkron aturan, skill, dan docs dari boilerplate tanpa reset, migrasi struktur lama, audit kode | **Hanya** `/sync-boilerplate` (`/sync-boilerplate audit` untuk audit saja)  | Tidak                                                            | A                 |
| `adopt-existing`   | Adopsi project lama (bukan clone baru) ke standar boilerplate dan alur AI-assisted, per step    | **Hanya** `/adopt-existing`                                                 | Tidak. Status disimpan di `docs/specs/000-project/adoption.md`   | A                 |

Kategori sinkron dijelaskan di skill `sync-boilerplate` (A = ambil dari boilerplate, C = merge per baris).

### `gx-coding`

[`SKILL.md`](../.claude/skills/gx-coding/SKILL.md) berisi tabel routing tugas → reference. Reference bisa dibaca langsung oleh developer:

| Reference                                                                               | Isi                                                                             |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [coding-standard.md](../.claude/skills/gx-coding/references/coding-standard.md)         | Format, penamaan file/variabel/fungsi/prop, import, TypeScript, styling, git    |
| [folder-structure.md](../.claude/skills/gx-coding/references/folder-structure.md)       | Penjelasan setiap folder di `src/` dan lokasi kode baru                         |
| [api-state-data-flow.md](../.claude/skills/gx-coding/references/api-state-data-flow.md) | Service API, hook data, store Zustand, context, config, param, helper           |
| [page.md](../.claude/skills/gx-coding/references/page.md)                               | Menambah page (path, route, menu, permission), page list, cek permission & tema |
| [tab.md](../.claude/skills/gx-coding/references/tab.md)                                 | Halaman dengan tab (`CardNavTab`)                                               |
| [component.md](../.claude/skills/gx-coding/references/component.md)                     | Membuat komponen baru di `component/`                                           |
| [modal-offcanvas.md](../.claude/skills/gx-coding/references/modal-offcanvas.md)         | Modal, off-canvas, dan tooltip tombol aksi                                      |
| [form.md](../.claude/skills/gx-coding/references/form.md)                               | Form, form edit, input dari API, membuat `SelectOption<Nama>`                   |
| [catalog.md](../.claude/skills/gx-coding/references/catalog.md)                         | Cara kerja form context dan komponen khusus project                             |
| [composition.md](../.claude/skills/gx-coding/references/composition.md)                 | Kapan memakai komponen apa, susunan halaman, kasus nyata, kesalahan umum        |

### `design-system`

[`SKILL.md`](../.claude/skills/design-system/SKILL.md) mengarahkan ke `references/components-index.md` (159 komponen beserta status), `patterns.md` (wadah dan susunan halaman), dan `tokens.md`. Jika berbeda dengan `gx-coding`, **`gx-coding` yang menang**. Perbaikan dilakukan di repo sumbernya, bukan di salinan ini.

### `sdd`

[`SKILL.md`](../.claude/skills/sdd/SKILL.md) berisi status, aturan gerbang, dan routing perintah. Daftar perintah dan contoh kalimat ada di [specs/README.md](specs/README.md).

-   `references/principles.md`: prinsip wajib di setiap tahap (dulu `constitution.md`)
-   `references/stage-*.md`: prosedur per tahap (spec, review, plan, tasks, implement, change, done, project)
-   `templates/`: spec, plan, tasks, change, pattern, dokumen domain, product/architecture

### `init-service`

[`SKILL.md`](../.claude/skills/init-service/SKILL.md) berisi pertanyaan, rekomendasi nama service, dan langkah instalasi → build → preview. Checklist dan status disimpan di `docs/specs/000-project/bootstrap.md` (salinan dari `templates/bootstrap.md`).

### `sync-boilerplate`

[`SKILL.md`](../.claude/skills/sync-boilerplate/SKILL.md) berisi kategori file A–E dan langkah sinkron. `references/migrate-*.md` dipakai sekali untuk project dengan struktur lama (aturan di `docs/`, rule di `.claude/rules/`, atau template di `docs/specs/_template/`). `references/migrate-stack-upgrade.md` memandu migrasi kode project yang masih React 18 / `react-router-dom` / Vite 5 / Bootstrap 5 ke stack boilerplate sekarang; ditawarkan di langkah 2, dikerjakan terpisah setelah user setuju.

### `adopt-existing`

[`SKILL.md`](../.claude/skills/adopt-existing/SKILL.md) mengatur adopsi project lama secara bertahap:

1. Audit (read-only)
2. Pasang perkakas AI
3. Kode inti dan baseline
4. Rewrite per fitur (`/sdd reverse` + `change` rewrite standar)
5. Penutupan dan PR

Satu panggilan = satu step (Step 4: satu fitur). Status disimpan di `docs/specs/000-project/adoption.md`, sehingga bisa dilanjutkan di sesi baru. Dikerjakan di branch `task/rewrite-standard-code`. Skill ini memakai ulang kategori file `sync-boilerplate`, tahap `sdd`, dan checker standar.

Langkah manual di project lama sebelum mengetik `/adopt-existing` (`<branch>` dan URL repo: bagian [Sumber Boilerplate](#sumber-boilerplate); project lama GX ONE umumnya `mfe`):

```bash
git checkout -b task/rewrite-standard-code
git remote add boilerplate https://github.com/RioBoy/vite-frontend-ts.git
git fetch boilerplate <branch>
git checkout boilerplate/<branch> -- .claude/skills/adopt-existing
```

## Hook

| Hook                                          | Event                                       | Fungsi                                                           |
| --------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------- |
| [sdd-gate.mjs](../.claude/hooks/sdd-gate.mjs) | `PreToolUse` (`Edit`, `Write`, `MultiEdit`) | Meminta konfirmasi user saat `src/` diubah tanpa plan `Approved` |

Didaftarkan di [`.claude/settings.json`](../.claude/settings.json). Hook ini **tidak pernah memblokir**; paling jauh menampilkan dialog konfirmasi berisi alasannya.

| Kondisi                                                           | Hasil      |
| ----------------------------------------------------------------- | ---------- |
| File di luar `src/`                                               | Lolos      |
| Project belum diinisialisasi (termasuk boilerplate sendiri)       | Lolos      |
| Branch bukan `feature/*` (`master`, `fix/*`, `chore/*`, `task/*`) | Lolos      |
| `feature/<scope>` dengan plan `Approved`/`In Progress`            | Lolos      |
| Spec `Coming Soon` (placeholder)                                  | Lolos      |
| Fitur `Done` dengan change `Approved`/`In Progress`               | Lolos      |
| `feature/<scope>` tanpa folder `docs/specs/NNN-<scope>/`          | Tanya user |
| Spec/plan masih `Draft`/`Review`, atau `Done` tanpa change aktif  | Tanya user |

Setujui dialog hanya untuk perbaikan yang diminta langsung atau placeholder; selebihnya selesaikan dulu tahap spec/plan lewat skill `sdd`. Pengaturan pribadi (izin, model) ditaruh di `.claude/settings.local.json` (tidak di-commit), bukan di `settings.json`.

## Checker Standar

[`check-standard.mjs`](../check-standard.mjs) di root project memindai `src/` (kode `.ts`/`.tsx`; stylesheet `.scss`/`.css` hanya untuk GX18) untuk pelanggaran aturan `core.md` dan `gx-coding` yang **bisa dideteksi mekanis**, mirip `make structure` di BE. Tanpa dependency (Node sesuai `.nvmrc`).

Aturan yang butuh penilaian tetap diaudit lewat skill `gx-coding`: pemilihan wadah dan komponen, susunan halaman, komponen di dalam komponen, dan mutasi data store.

### Cara pakai

| Perintah                                            | Fungsi                                                                  |
| --------------------------------------------------- | ----------------------------------------------------------------------- |
| `npm run check:standard`                            | Seluruh `src/`                                                          |
| `npm run check:standard -- --changed`               | File yang berubah terhadap `HEAD` + file baru (dipakai saat verifikasi) |
| `npm run check:standard -- --changed origin/master` | File yang berubah terhadap ref lain (mis. sebelum PR)                   |
| `npm run check:standard -- --path src/page/invoice` | Satu folder atau file (boleh diulang)                                   |
| `npm run check:standard -- --json`                  | Keluaran JSON (untuk dibaca Claude atau skrip lain)                     |

Exit code: `0` tanpa error (warning tidak menggagalkan), `1` ada error, `2` argumen salah. Contoh keluaran:

```
GX03 no-inline-style (error) — 1 temuan · sumber: core.md Larangan
  src/page/customer/Detail.page.tsx:88  inline style lewat style={{...}}; pakai class atau helper backgroundColorAndColor<Nama>

Total: 1 error, 1 warning, 1 dikecualikan (GX10: 1) · 120 file dipindai
```

### Aturan

| Kode | Aturan                                                                                                                                                                                                       | Sumber                                                      | Tingkat |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- | ------- |
| GX01 | Tanpa `useCallback`, `useMemo`, `memo`                                                                                                                                                                       | `core.md` Larangan                                          | error   |
| GX02 | Tanpa `eslint-disable` untuk `react-hooks/exhaustive-deps`, atau tanpa nama rule                                                                                                                             | `core.md` Larangan                                          | error   |
| GX03 | Tanpa inline style objek (`style={{`, `otherStyle={{`); `otherStyle={backgroundColorAndColor<Nama>(...)}` boleh                                                                                              | `core.md` Larangan                                          | error   |
| GX04 | `import.meta.env` hanya di `config/env.config.ts` (dan `helper/base/pathFile.helper.ts`)                                                                                                                     | `core.md` Larangan                                          | error   |
| GX05 | Import lokal (`./`, `../`, `@/`) tanpa ekstensi `.ts`/`.tsx`/`.js`                                                                                                                                           | `coding-standard.md` Import                                 | error   |
| GX06 | lodash diimpor per fungsi, bukan `import _ from 'lodash'`                                                                                                                                                    | `coding-standard.md` Import                                 | error   |
| GX07 | Maksimal 2 `useEffect` per komponen/hook tingkat atas                                                                                                                                                        | `coding-standard.md` useEffect                              | error   |
| GX08 | File di `page/<fitur>/` tidak mengimpor dari `page/<fitur-lain>/`                                                                                                                                            | `core.md` Larangan                                          | error   |
| GX09 | Tidak memakai `isEmpty(actions.x)` untuk mengecek function (`actions.other` adalah objek, boleh)                                                                                                             | `coding-standard.md` Komponen                               | error   |
| GX10 | Penamaan file: `*.type.ts`, `*.param.ts`, `*.path.ts`, `*.context.tsx`, `use*.hook.ts`, `use*.store.ts`, komponen `*Page` di `*.page.tsx`; folder `param/` bukan `params/`                                   | `coding-standard.md` Penamaan File                          | error   |
| GX11 | Prop class berawalan `className` (kecuali prop library `buttonClass`, `inputClass`, `popupClassName`)                                                                                                        | `coding-standard.md` Props                                  | warning |
| GX12 | Nama lama dari `docs/legacy-names.md` (identifier dan nama file)                                                                                                                                             | `docs/legacy-names.md`                                      | error   |
| GX13 | Komponen di `page/`/`common/` dengan `useState` + `useEffect` + impor `service/api` (fetch manual)                                                                                                           | `core.md`, `composition.md` §5                              | warning |
| GX14 | Render kondisional `{cond && <Jsx />}`; pakai ternary `: null`                                                                                                                                               | `core.md` Pola penulisan                                    | warning |
| GX15 | `<button>` atau `<p onClick>` mentah di `page/`                                                                                                                                                              | `composition.md` §5                                         | warning |
| GX16 | File di `common/`, `component/`, `config/`, `context/`, `helper/`, `hook/`, `param/`, `service/`, `store/`, `type/` tidak mengimpor dari `page/`                                                             | `core.md` Larangan, `folder-structure.md` Arah dependensi   | warning |
| GX17 | Ikon `iconsax-react` dirender lewat `<IconBase icon={Nama} />`, bukan `<Nama />` langsung (React 19)                                                                                                         | `coding-standard.md` Icon                                   | error   |
| GX18 | Class Bootstrap 5 di string literal (breakpoint sufiks `col-md-6`, `btn-<warna>`, `text-primary`, `modal-*`, `offcanvas-*`, `dropdown-*`, `form-check*`, event `*.bs.modal`) dan `--bs-*` di kode/stylesheet | `docs/theme-bootstrap6.md` §4, `coding-standard.md` Styling | error   |

`warning` dipakai untuk aturan heuristik yang bisa salah deteksi: dilaporkan, tetapi tidak menggagalkan.

### Pengecualian

Hanya lewat tabel **Daftar** di [standard-exceptions.md](standard-exceptions.md): kode aturan, path/glob, alasan, dan tanggal persetujuan. Tidak ada komentar abaikan per baris. Temuan yang cocok dilaporkan sebagai "dikecualikan". File yang sama dibaca Claude sebelum audit atau rewrite.

### Siapa yang memakai

| Pemakai                                   | Kegunaan                                                                    |
| ----------------------------------------- | --------------------------------------------------------------------------- |
| Developer                                 | Sebelum commit/PR: `-- --changed` atau `-- --changed origin/<branch>`       |
| Skill `sdd` (implementasi, done, reverse) | Verifikasi (`--changed`) dan pencatatan temuan saat reverse spec (`--path`) |
| Skill `sync-boilerplate` langkah 7        | Audit kode setelah aturan berubah                                           |
| Skill `adopt-existing`                    | Baseline (Step 1, 3, 5) dan target nol error per fitur (Step 4, `--path`)   |

### Batasan

-   Berbasis pola teks, bukan AST. GX07 menghitung `useEffect` per deklarasi tingkat atas (`const`/`function` tanpa indentasi), sehingga hook kustom yang didefinisikan di dalam komponen ikut terhitung ke komponen itu.
-   Pengecualian berlaku per file, bukan per baris. Di file yang dikecualikan, perbaiki dulu temuan yang bisa diperbaiki sebelum menambahkan barisnya.
-   Hanya memindai `src/`. Komentar diabaikan untuk aturan kode (GX02 justru membaca komentar).
-   `npm run lint` tetap terpisah; checker tidak menggantikannya.

## Menambah atau Mengubah Skill

1. Buat folder `.claude/skills/<nama>/` dengan `SKILL.md`. Frontmatter `description` menyebut kapan skill dipakai (kata pemicu yang spesifik). Tambah `disable-model-invocation: true` jika skill hanya boleh dijalankan lewat perintah.
2. Detail panjang ditaruh di `references/` dan dirujuk dari tabel routing di `SKILL.md`, supaya hanya dibaca saat perlu.
3. Tambahkan baris di **Daftar Skill** dokumen ini (dan bagian singkatnya).
4. Jika skill **wajib** dipanggil pada kondisi tertentu, tambahkan satu baris di tabel skill `CLAUDE.md`.
5. Tentukan kategori sinkron di skill `sync-boilerplate` jika skill boleh diedit project.
6. Aturan kode baru tetap ditulis di reference `gx-coding`; hanya ringkasan satu baris yang masuk `core.md` (lihat `CLAUDE.md` bagian Pengingat Utama).
7. Jika aturan baru (atau yang berubah) **bisa dicek mekanis**, tambahkan atau perbarui aturannya di `check-standard.mjs` (konstanta `RULES` berisi kode, nama, tingkat, sumber) dan tabel Aturan di bagian Checker Standar. Uji dengan contoh yang melanggar dan yang tidak.
