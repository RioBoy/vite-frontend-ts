# Glossary: Istilah dan Singkatan

<!--
Template dokumen domain. Salin ke docs/glossary.md HANYA setelah user menyetujui (.claude/skills/sdd/references/principles.md bagian 5).
Sumber awal: docs/specs/000-project/product.md bagian 5 (Istilah Domain Awal).
Contoh acuan: gxone-fe-billing-management docs/glossary.md.
-->

Istilah yang ditandai _(perkiraan)_ disimpulkan dari pemakaian di kode, tidak tertulis eksplisit. Konfirmasi ke tim jika ragu.

## Entitas Utama

| Istilah                     | Arti di project ini |
| --------------------------- | ------------------- |
| **<Istilah>** (`fieldName`) |                     |

## Status

| Entitas | Status (id → nama) | Pengecek di kode       |
| ------- | ------------------ | ---------------------- |
|         |                    | `IS_<NAMA>_STATUS_<X>` |

## Singkatan

| Singkatan | Kepanjangan | Arti |
| --------- | ----------- | ---- |
|           |             |      |

## Istilah Teknis Project

| Istilah        | Arti                                                                |
| -------------- | ------------------------------------------------------------------- |
| Service        | Satu micro-frontend GX ONE (`gxone-fe-<service>`)                   |
| Base app       | Aplikasi induk GX ONE yang memuat service lewat Module Federation   |
| Data referensi | Data dropdown (status, tipe, cabang) yang disimpan di store Zustand |
