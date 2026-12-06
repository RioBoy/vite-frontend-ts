# Specs: Spec-Driven Development (SDD)

Folder ini berisi spesifikasi fitur milik project. Setiap fitur ditulis dulu sebagai dokumen (**spec → plan → tasks**), di-review, baru dikerjakan. Prosedur, prinsip, dan template ada di skill Claude Code, bukan di folder ini.

| Lokasi                                                           | Isi                                                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `docs/specs/`                                                    | **Milik project**: spec level project dan spec per fitur                                 |
| `docs/general-specs/`                                            | **Rujukan bersama**: general spec (PRD) dari tim BE, FE, dan mobile. Read-only           |
| Skill `sdd`, `init-service`, `sync-boilerplate`, hook `sdd-gate` | Prosedur, prinsip, template, dan gerbang. Lihat [docs/ai-assisted.md](../ai-assisted.md) |

## Isi Folder

```
docs/specs/
├── README.md         # Dokumen ini
├── 000-project/      # product.md, architecture.md, bootstrap.md (status inisialisasi)
└── NNN-<scope>/      # Satu folder per fitur
    ├── spec.md       # apa dan kenapa
    ├── plan.md       # bagaimana, dipetakan ke src/
    ├── tasks.md      # urutan kerja yang bisa diverifikasi
    └── change/       # iterasi setelah Done: YYYY-MM-DD-<slug>.md
```

## Alur dan Perintah

```
Brief ─► spec ─► (review) ─► plan ─► (review) ─► tasks ─► implementasi per task ─► done ─► change (jika ada iterasi)
```

| Tahap               | Perintah                        | Contoh kalimat biasa                                      |
| ------------------- | ------------------------------- | --------------------------------------------------------- |
| Inisialisasi        | -                               | "Inisialisasi project ini."                               |
| Isi project         | `/sdd project`                  | "Isi product dan architecture dari general spec ini: ..." |
| Spec baru           | `/sdd new <scope> <brief>`      | "Saya mau buat fitur payment: ..."                        |
| Review              | `/sdd review <NNN>`             | "Review spec 004."                                        |
| Plan                | `/sdd plan <NNN>`               | "Spec 004 sudah oke, buat plan."                          |
| Tasks               | `/sdd tasks <NNN>`              | "Plan 004 approved, buat tasks."                          |
| Implementasi        | `/sdd do <NNN> <nomor>`         | "Kerjakan task 1–3 fitur 004."                            |
| Selesai             | `/sdd done <NNN>`               | "Fitur 004 sudah selesai semua."                          |
| Change              | `/sdd change <NNN> <ringkasan>` | "Feedback meeting invoice: ..."                           |
| Reverse spec        | `/sdd reverse <scope>`          | "Fitur invoice sudah ada kodenya, buatkan spec-nya."      |
| Status semua fitur  | `/sdd status`                   | "Status fitur apa saja sekarang?"                         |
| Sinkron boilerplate | `/sync-boilerplate`             | Hanya lewat perintah                                      |

Kalimat biasa memanggil skill `sdd` secara otomatis. Perintah `/sdd ...` dipakai jika ingin tahap yang pasti.

## Status

| Status        | Arti                                                                 | Boleh menulis kode? |
| ------------- | -------------------------------------------------------------------- | ------------------- |
| `Coming Soon` | Menu/route dipasang dengan halaman placeholder (pattern coming-soon) | Hanya placeholder   |
| `Draft`       | Spec sedang ditulis, masih ada pertanyaan terbuka                    | Tidak               |
| `Review`      | Spec/plan menunggu persetujuan user                                  | Tidak               |
| `Approved`    | Plan disetujui                                                       | Ya                  |
| `In Progress` | Sedang dikerjakan per task                                           | Ya                  |
| `Done`        | Semua task selesai dan terverifikasi                                 | Lewat `change/`     |

Folder `NNN-<scope>`: nomor tiga digit, `<scope>` sama dengan branch `feature/<scope>` dan scope commit `feat(<scope>): ...`. Hook gerbang membaca nama branch ini untuk menemukan spec fitur.

## Contoh

[001-example-test/](001-example-test/) adalah contoh lengkap (spec, plan, tasks) yang ditulis mundur dari `src/page/example/test/`. Folder ini dihapus bersama `page/example/` jika user memilih menghapus contoh saat inisialisasi.
