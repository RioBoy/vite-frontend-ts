---
name: sdd
description: Alur Spec-Driven Development project GX ONE (spec → plan → tasks → implementasi → done, plus change). Pakai saat user membahas fitur baru, brief, memilih pattern, membuat atau mereview spec/plan/tasks, mengerjakan task bernomor, menyelesaikan fitur, mencatat feedback meeting/bug/perubahan API pada fitur yang sudah ada, mengubah coming-soon menjadi fitur lengkap, mengisi 000-project (product, architecture), menulis spec mundur dari kode fitur yang sudah ada (reverse spec), atau menanyakan status fitur. Berisi status, aturan gerbang, routing per tahap, prinsip (constitution), dan template.
argument-hint: '[new <scope> <brief> | review <NNN> | plan <NNN> | tasks <NNN> | do <NNN> <nomor> | change <NNN> <ringkasan> | done <NNN> | reverse <scope> | project | status]'
---

# Spec-Driven Development (SDD)

Fitur dikerjakan lewat dokumen dulu (**spec → plan → tasks**), di-review user, baru ditulis kodenya. Skill ini berisi aturan, prosedur per tahap, dan template. Dokumen hasilnya milik project dan disimpan di `docs/specs/`:

```
docs/specs/
├── README.md        # ringkasan untuk developer
├── 000-project/     # product.md, architecture.md, bootstrap.md (status inisialisasi)
└── NNN-<scope>/     # satu folder per fitur
    ├── spec.md
    ├── plan.md
    ├── tasks.md
    └── change/YYYY-MM-DD-<slug>.md
```

Prinsip wajib di semua tahap ada di [principles.md](references/principles.md). Baca sekali per sesi sebelum tahap pertama.

## Aturan Gerbang

1. Project belum diinisialisasi (lihat `CLAUDE.md`) → jalankan skill `init-service` dulu.
2. **Tidak ada kode di `src/` sebelum plan `Approved`.** Pengecualian: placeholder pattern `coming-soon` dan perbaikan yang diminta langsung user.
3. Kerjakan **hanya** task yang nomornya disetujui user; centang setelah verifikasi lulus.
4. Fitur `Done` tidak diubah lewat `spec.md` lama, tetapi lewat file `change/`.
5. Pertanyaan terbuka tidak ditebak. Asumsi yang terpaksa diambil ditandai `(asumsi)`.

Hook `.claude/hooks/sdd-gate.mjs` meminta konfirmasi user saat Edit/Write di `src/` tanpa plan `Approved` di branch `feature/<scope>`. Jangan mencari jalan memutarinya; jika user menyetujui (perbaikan langsung), lanjutkan.

## Status

| Status        | Arti                                                                 | Boleh menulis kode? |
| ------------- | -------------------------------------------------------------------- | ------------------- |
| `Coming Soon` | Menu/route dipasang dengan halaman placeholder (pattern coming-soon) | Hanya placeholder   |
| `Draft`       | Spec sedang ditulis, masih ada pertanyaan terbuka                    | Tidak               |
| `Review`      | Spec/plan menunggu persetujuan user                                  | Tidak               |
| `Approved`    | Plan disetujui                                                       | Ya                  |
| `In Progress` | Sedang dikerjakan per task                                           | Ya                  |
| `Done`        | Semua task selesai dan terverifikasi                                 | Lewat `change/`     |

`Visibility` di meta spec terpisah dari status: `Active` (route dan menu tampil), `Coming Soon` (tampil, isi `PageComingSoonLayout`), `Hidden` (kode ada, route dan menu di-comment sementara dengan tanda komentar).

## Konvensi Penamaan

-   Folder fitur `NNN-<scope>`: nomor urut tiga digit (lanjutan nomor terbesar di `docs/specs/`), `<scope>` kebab-case. `000` dicadangkan untuk `000-project`.
-   `<scope>` **sama dengan** scope commit dan nama branch: `003-billing-statement` ↔ `feat(billing-statement): ...` ↔ `feature/billing-statement`.
-   File change: `change/YYYY-MM-DD-<slug>.md`.

## Routing

Jika dipanggil dengan argumen, ikuti baris yang cocok. Jika dari kalimat biasa, tentukan tahap dari tabel **Menentukan Tahap** di bawah.

| Perintah                   | Prasyarat                                 | Baca                                                                                        |
| -------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------- |
| `new <scope> <brief>`      | -                                         | [stage-spec.md](references/stage-spec.md), [pattern/README.md](templates/pattern/README.md) |
| `review <NNN>`             | spec atau plan berstatus `Draft`/`Review` | [stage-review.md](references/stage-review.md)                                               |
| `plan <NNN>`               | spec `Approved`                           | [stage-plan.md](references/stage-plan.md)                                                   |
| `tasks <NNN>`              | plan `Approved`                           | [stage-tasks.md](references/stage-tasks.md)                                                 |
| `do <NNN> <nomor>`         | plan `Approved`/`In Progress`             | [stage-implement.md](references/stage-implement.md) + skill `gx-coding`                     |
| `change <NNN> <ringkasan>` | fitur ada (biasanya `Done`)               | [stage-change.md](references/stage-change.md)                                               |
| `done <NNN>`               | semua task tercentang                     | [stage-done.md](references/stage-done.md)                                                   |
| `reverse <scope>`          | kode fitur ada, belum punya spec          | [stage-reverse.md](references/stage-reverse.md)                                             |
| `project`                  | project sudah diinisialisasi              | [stage-project.md](references/stage-project.md)                                             |
| `status`                   | -                                         | Bagian **Status Semua Fitur** di bawah                                                      |

### Menentukan Tahap

| Kondisi fitur                                           | Tahap berikutnya                            |
| ------------------------------------------------------- | ------------------------------------------- |
| Belum ada folder `NNN-<scope>`, kode belum ada          | `new`                                       |
| Belum ada folder `NNN-<scope>`, kode fitur sudah ada    | `reverse`                                   |
| spec `Draft` (ada pertanyaan terbuka)                   | Lanjutkan spec, tanyakan pertanyaan terbuka |
| spec `Review`                                           | Tunggu persetujuan atau `review`            |
| spec `Approved`, belum ada `plan.md` terisi             | `plan`                                      |
| plan `Review`                                           | Tunggu persetujuan atau `review`            |
| plan `Approved`, `tasks.md` belum terisi                | `tasks`                                     |
| plan `Approved`/`In Progress`, ada task belum dicentang | `do` (tanya nomor task yang disetujui)      |
| Semua task tercentang                                   | `done`                                      |
| `Done` lalu ada feedback/bug/perubahan                  | `change`                                    |
| `Coming Soon` dan kebutuhan sudah jelas                 | `new` di folder yang sama, pattern lengkap  |

### Status Semua Fitur

Baca meta (`Status`, `Visibility`, `Pattern`) di setiap `docs/specs/NNN-*/spec.md` dan `plan.md`, hitung task `[ ]` vs `[x]` di `tasks.md`, dan change yang belum `Done`. Tampilkan satu tabel: No/Scope, Pattern, Status spec, Status plan, Task (selesai/total), Visibility, Change aktif, Tahap berikutnya. Jangan mengubah file apa pun.

## Template

Template disalin dulu, **jangan** diisi di tempat.

| Template                                       | Dipakai di tahap                            |
| ---------------------------------------------- | ------------------------------------------- |
| [feature/spec.md](templates/feature/spec.md)   | `new`                                       |
| [feature/plan.md](templates/feature/plan.md)   | `plan`                                      |
| [feature/tasks.md](templates/feature/tasks.md) | `tasks`                                     |
| [change.md](templates/change.md)               | `change`                                    |
| [pattern/](templates/pattern/README.md)        | `new` (pertanyaan wajib per jenis fitur)    |
| [project/](templates/project/)                 | `project` (product, architecture)           |
| [docs/](templates/docs/)                       | `done` (dokumen domain, setelah konfirmasi) |

## Contoh

`docs/specs/001-example-test/` adalah contoh lengkap (spec, plan, tasks) yang ditulis mundur dari `src/page/example/test/`. Jika folder itu sudah dihapus saat inisialisasi, baca dari remote boilerplate: `git show boilerplate/feature/ai-assisted:docs/specs/001-example-test/spec.md`.
