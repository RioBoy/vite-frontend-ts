# General Specs

Folder ini berisi **general spec**: PRD bersama yang disusun tim BE, FE, dan mobile. Dokumen ini menjadi rujukan saat setiap tim menyusun spec masing-masing. Spec khusus FE (spec → plan → tasks) ada di [`docs/specs/`](../specs/README.md).

## Isi

| File                        | Isi                                                              |
| --------------------------- | ---------------------------------------------------------------- |
| `<service>-general-spec.md` | PRD bersama untuk service ini. Format mengikuti dokumen aslinya. |

Boilerplate menyertakan `customer-general-spec.md` kosong. File ini di-rename menjadi `<service>-general-spec.md` saat inisialisasi (`docs/specs/000-project/bootstrap.md` bagian 2).

## Aturan

1. **Read-only bagi FE dan AI.** Isi disalin apa adanya dari dokumen bersama. Perubahan dilakukan di dokumen sumber, lalu user menyalin ulang ke sini.
2. AI tidak mengedit, merapikan, atau memformat file general spec (termasuk Prettier).
3. Format bebas, tanpa template. Jangan mengubah struktur dokumen agar mirip spec FE.

## Cara Dipakai

| Tahap SDD FE                                      | Pemakaian general spec                                                                                       |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Isi project (`docs/specs/000-project/product.md`) | Tujuan, scope, role, dan daftar fitur diturunkan dari general spec. Isi baris meta **General spec**          |
| Spec fitur (`docs/specs/NNN-<scope>/spec.md`)     | Baca bagian general spec yang terkait fitur, lalu isi baris meta **General spec** dengan bagian yang dirujuk |
| Plan dan implementasi                             | Tidak dibaca ulang kecuali ada pertanyaan; acuan teknis tetap `spec.md` dan `plan.md`                        |

Jika general spec belum tersedia, lanjutkan tanpa rujukan dan tulis `Belum ada` di baris meta.

## Konflik

Jika spec FE, permintaan user, atau kondisi kode berbeda dengan general spec:

1. Jangan menyesuaikan diam-diam, baik di spec FE maupun di general spec.
2. Laporkan ke user: bagian general spec yang dirujuk, isi yang berbeda, dan usulan.
3. Keputusan user dicatat di **Decision Log** spec fitur. Jika general spec yang perlu diubah, user memperbaruinya di dokumen sumber lalu menyalin ulang ke sini.
