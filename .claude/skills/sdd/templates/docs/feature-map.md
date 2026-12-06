# Peta Fitur <Nama Tampilan>

<!--
Template dokumen domain. Salin ke docs/<service>-feature.md HANYA setelah user menyetujui (.claude/skills/sdd/references/principles.md bagian 5).
Isinya kondisi kode SAAT INI, bukan riwayat. Riwayat dan alasan ada di docs/specs/.
Setelah disalin, tambahkan baris file ini ke tabel dokumentasi di CLAUDE.md dan docs/README.md.
Contoh acuan: gxone-fe-billing-management docs/billing-feature.md.
-->

Ringkasan setiap halaman: route, file utama, aksi, dan API. Istilah domain ada di [glossary.md](glossary.md); aturan perhitungan di [<domain>-logic.md](<domain>-logic.md).

Semua halaman dibungkus `SuspenseLayout` dengan `titlePage="<Nama Tampilan>"`. Path memakai prefix `ROUTE_APP` (`/<service>`).

## 1. <Nama Fitur>

> Spec: `docs/specs/NNN-<scope>/` · Visibility: Active

| Route              | Page                  | Fungsi       |
| ------------------ | --------------------- | ------------ |
| `<fitur>Path.main` | `<Fitur>.page.tsx`    | List <fitur> |
| `<fitur>Path.add`  | `<Fitur>Add.page.tsx` | Tambah       |

### List

-   Data: `useDataListHook` + `api<Nama>.list`. Filter lewat `AdvanceSearch`.
-   Detail: `OffCanvas<Nama>Detail` dengan `api<Nama>.detail(uuid)`.
-   Aksi per baris (`component/<Fitur>MainLayout.tsx`):

| Aksi | Tampil jika | Handler |
| ---- | ----------- | ------- |
|      |             |         |

### Form

-   <!-- Container, hook, section, alur singkat. Rincian perhitungan di <domain>-logic.md. -->

### API (`service/api/<domain>.api.ts`)

| Fungsi | Endpoint | Catatan |
| ------ | -------- | ------- |
|        |          |         |

### Belum selesai / catatan

-   <!-- mis. Aksi PDF masih handler kosong, menunggu API. -->

## 2. Setting

Setiap halaman setting berisi tab (`objectTab` / `objectTabContent`). Satu tab = satu container.

| Tab | Container | API | Aksi | Dipakai di |
| --- | --------- | --- | ---- | ---------- |
|     |           |     |      |            |
