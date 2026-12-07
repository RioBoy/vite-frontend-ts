---
name: gx-coding
description: Aturan menulis kode project GX ONE (React + TypeScript + Vite, varian standalone dan micro-frontend). Wajib dipakai sebelum membuat atau mengubah kode di src/, yaitu page, route, path, menu, permission, list/tabel, detail, tab, form, SelectOption, modal, off-canvas, tooltip, komponen baru, API/endpoint, hook, store zustand, context, config, param, helper, tipe, serta saat review, audit, atau menyalin kode dari service lain. Berisi tabel routing tugas → reference (penamaan, import, struktur folder, alur data, komposisi halaman).
---

# GX ONE Coding Rules

Skill ini menjawab **bagaimana menulis kodenya**: penamaan, import, lokasi file, alur data, dan susunan JSX. Komponen dan pola tampilan apa yang dipakai ada di skill `design-system`. Jika keduanya berbeda, **skill ini menang** (inilah "rule projek" yang dimaksud `design-system`), dan perbedaannya disebut ke user. Contoh markup di `design-system` masih memakai class Bootstrap 5 (`col-md-6`, `btn-primary`, `modal`, `dropdown-item`); tulis padanan Bootstrap 6 sesuai [coding-standard.md](references/coding-standard.md) Styling. Rujukan `.claude/rules/...` di skill `design-system` (mis. `.claude/rules/component/composition.md`) berarti file dengan nama sama di `references/` skill ini.

Aturan inti yang selalu berlaku sudah dimuat dari `.claude/rules/core.md`. Reference di bawah berisi detail dan contoh kodenya.

## Alur Kerja

1. Cari jenis tugas di **Tabel Routing**. Satu tugas bisa cocok dengan beberapa baris; baca semuanya.
2. Baca reference **wajib** sebelum menulis kode. Jika disebut nomor bagian, cukup baca bagian itu, kecuali butuh konteks lebih.
3. Untuk memilih komponen atau wadah (modal/off-canvas/halaman), baca juga skill `design-system`.
4. Sebelum selesai, cocokkan dengan [Checklist](#checklist).

Path di reference relatif terhadap `src/`. Jika `page/example/` sudah dihapus, file acuan contoh dibaca dari remote boilerplate: `git show boilerplate/<branch>:src/page/example/test/ExampleTest.page.tsx` (remote ditambahkan lewat langkah 1 skill `sync-boilerplate`).

## Tabel Routing

### Halaman

| Tugas                                         | Wajib dibaca                                                                                                               | Tambahan bila perlu                                                                 |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Menambah page (path, route, menu, permission) | [page.md](references/page.md) §1                                                                                           | [folder-structure.md](references/folder-structure.md) Struktur Satu Fitur           |
| Memilih wadah, judul halaman, sidebar         | [composition.md](references/composition.md) §1                                                                             | skill `design-system` `references/patterns.md`                                      |
| Page list (tabel, search, pagination)         | [page.md](references/page.md) §2, [composition.md](references/composition.md) §3a, §2b–2c                                  | [api-state-data-flow.md](references/api-state-data-flow.md) §2 `useDataListHook`    |
| List dengan detail off-canvas                 | [composition.md](references/composition.md) §3b, [modal-offcanvas.md](references/modal-offcanvas.md) §2                    |                                                                                     |
| Mode tampilan card/table                      | [page.md](references/page.md) §2 "Mode tampilan card/table"                                                                |                                                                                     |
| Halaman detail                                | [composition.md](references/composition.md) §1d, §3d, §2h                                                                  | [api-state-data-flow.md](references/api-state-data-flow.md) §2 `useDataDetailHook`  |
| Halaman dengan tab (`CardNavTab`)             | [tab.md](references/tab.md), [composition.md](references/composition.md) §3e                                               |                                                                                     |
| Fitur besar (container per tab/menu)          | [composition.md](references/composition.md) §3f, [folder-structure.md](references/folder-structure.md) Struktur Satu Fitur | [api-state-data-flow.md](references/api-state-data-flow.md) §5 (`WrapBuildContext`) |
| Placeholder `coming-soon`                     | [composition.md](references/composition.md) §3g                                                                            |                                                                                     |
| Cek permission / tema di komponen             | [page.md](references/page.md) §1e, §3                                                                                      |                                                                                     |

### Form dan input

| Tugas                                     | Wajib dibaca                                                                                                                | Tambahan bila perlu                                                    |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Form add/edit (halaman)                   | [form.md](references/form.md), [catalog.md](references/catalog.md) §0, [composition.md](references/composition.md) §2f, §3c |                                                                        |
| Form add/edit di modal / off-canvas       | [form.md](references/form.md), [modal-offcanvas.md](references/modal-offcanvas.md) §1d                                      | [catalog.md](references/catalog.md) §0                                 |
| Input dari API, `SelectOption<Nama>` baru | [form.md](references/form.md) "Input dengan data dari API" + "Membuat `SelectOption<Nama>`"                                 | [api-state-data-flow.md](references/api-state-data-flow.md) §4 (store) |
| Tipe form → payload (`Omit` / `Pick`)     | [coding-standard.md](references/coding-standard.md) Tipe                                                                    |                                                                        |

### Komponen

| Tugas                                           | Wajib dibaca                                                                                                                  | Tambahan bila perlu                                   |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Membuat komponen baru (`component/`, `common/`) | skill `design-system` (cek dulu yang sudah ada), [catalog.md](references/catalog.md), [component.md](references/component.md) | [folder-structure.md](references/folder-structure.md) |
| Modal, off-canvas, tooltip                      | [modal-offcanvas.md](references/modal-offcanvas.md)                                                                           | [composition.md](references/composition.md) §1a       |
| Status / badge (warna dari API)                 | [composition.md](references/composition.md) §2d                                                                               |                                                       |
| Konfirmasi dan hapus                            | [composition.md](references/composition.md) §2e                                                                               |                                                       |
| File, upload, preview                           | [composition.md](references/composition.md) §2g, [catalog.md](references/catalog.md) §9                                       |                                                       |
| Isi sel tabel, dropdown, tampilan list          | [composition.md](references/composition.md) §2a–2c                                                                            |                                                       |

### Data dan state

| Tugas                                   | Wajib dibaca                                                     | Tambahan bila perlu                                                        |
| --------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Endpoint dan fungsi API                 | [api-state-data-flow.md](references/api-state-data-flow.md) §1   | [folder-structure.md](references/folder-structure.md) `service/`           |
| Hook data (list, detail, form)          | [api-state-data-flow.md](references/api-state-data-flow.md) §2–3 | [coding-standard.md](references/coding-standard.md) useEffect              |
| Store zustand (data referensi/dropdown) | [api-state-data-flow.md](references/api-state-data-flow.md) §4   |                                                                            |
| Context                                 | [api-state-data-flow.md](references/api-state-data-flow.md) §5   |                                                                            |
| Config, konstanta, param, helper        | [api-state-data-flow.md](references/api-state-data-flow.md) §6–8 | [folder-structure.md](references/folder-structure.md) `config/`, `helper/` |
| Env baru                                | [coding-standard.md](references/coding-standard.md) Environment  |                                                                            |

### Umum

| Tugas                                           | Wajib dibaca                                                                                                                                 |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Ragu soal lokasi file / isi folder              | [folder-structure.md](references/folder-structure.md)                                                                                        |
| Penamaan detail, import detail, styling, icon   | [coding-standard.md](references/coding-standard.md)                                                                                          |
| Menyalin kode dari service lain (customer, dll) | [coding-standard.md](references/coding-standard.md) Catatan Penamaan, `docs/legacy-names.md`, [composition.md](references/composition.md) §5 |
| Review / audit kode                             | [coding-standard.md](references/coding-standard.md), [composition.md](references/composition.md) §5, [Checklist](#checklist)                 |

## Daftar Reference

| File                                                        | Isi                                                                       |
| ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| [coding-standard.md](references/coding-standard.md)         | Prettier, penamaan file/kode/konstanta/tipe, import, env, pola, lint      |
| [folder-structure.md](references/folder-structure.md)       | Struktur root dan `src/`, isi tiap folder, struktur satu fitur            |
| [api-state-data-flow.md](references/api-state-data-flow.md) | §1 API, §2–3 hook, §4 store, §5 context, §6 config, §7 param, §8 helper   |
| [page.md](references/page.md)                               | §1 page baru (path, route, menu, permission), §2 page list, §3 permission |
| [tab.md](references/tab.md)                                 | Halaman dengan `CardNavTab`                                               |
| [component.md](references/component.md)                     | Langkah membuat komponen baru                                             |
| [modal-offcanvas.md](references/modal-offcanvas.md)         | §1 modal, §2 off-canvas, §3 tooltip                                       |
| [form.md](references/form.md)                               | Pola form, form edit, input dari API, `SelectOption<Nama>`                |
| [catalog.md](references/catalog.md)                         | §0 form context, komponen khusus project                                  |
| [composition.md](references/composition.md)                 | §1 wadah, §2 komponen mirip, §3 susunan halaman, §4 kasus, §5 kesalahan   |

## Checklist

-   [ ] File dan komponen diberi nama sesuai [coding-standard.md](references/coding-standard.md)
-   [ ] Props punya tipe di `type/`, dengan default di destructuring
-   [ ] Callback dikumpulkan di `actions`; prop class memakai awalan `className`
-   [ ] Urutan import benar; import luar modul memakai `@/`, tanpa ekstensi
-   [ ] Env baru lewat `config/env.config.ts`
-   [ ] ID modal / off-canvas / tooltip ditambahkan di `src/config/`
-   [ ] Modal dan off-canvas dirender di dalam `CreatePortalLayout`
-   [ ] Page baru: path, route di `App.tsx`, menu di `Main.menu.tsx`, permission (jika data akses sudah aktif)
-   [ ] Tidak ada pola di [composition.md](references/composition.md) §5 Kesalahan Umum
-   [ ] Maksimal 2 `useEffect` per hook/komponen ([coding-standard.md](references/coding-standard.md) useEffect)
-   [ ] File yang diubah lolos Prettier, `tsc`, dan tidak menambah masalah lint
-   [ ] `npm run check:standard -- --changed` tanpa error (pengecualian hanya lewat `docs/standard-exceptions.md`)
