# Tasks: <Nama Fitur>

| Meta       |                    |
| ---------- | ------------------ |
| No / Scope | `NNN` / `<scope>`  |
| Plan       | [plan.md](plan.md) |
| Status     | Approved           |

> Kerjakan hanya nomor yang disetujui user. Centang `[x]` setelah task selesai dan verifikasinya lulus.
> Setiap file yang diedit diformat dengan `npx prettier --write <file>`. Jangan commit.

## Persiapan

-   [ ] **T1** — Type: `page/<fitur>/type/<fitur>.type.ts`
    -   Verifikasi: tidak ada `any` baru untuk response/payload
-   [ ] **T2** — Param: `page/<fitur>/param/<fitur>.param.ts`
-   [ ] **T3** — Config: konstanta fitur dan ID modal/off-canvas/tooltip (key/`id` tab `CardNavTab` tidak perlu config, ditulis literal di JSX)
-   [ ] **T4** — API: endpoint + fungsi API
    -   Verifikasi: endpoint sesuai kontrak di spec bagian 8
-   [ ] **T5** — Store (jika ada data referensi baru)

## Implementasi

-   [ ] **T6** — Component: <!-- nama komponen -->
-   [ ] **T7** — Page: `page/<fitur>/<Fitur>.page.tsx`
-   [ ] **T8** — Path, route `App.tsx`, menu sidebar, permission

## Verifikasi

-   [ ] **T9** — `npx tsc -p tsconfig.app.json --noEmit` lulus
-   [ ] **T10** — `npm run build` lulus
-   [ ] **T11** — Acceptance criteria spec bagian 10 dicek (tandai yang butuh cek manual oleh user)

## Penutup

-   [ ] **T12** — Ubah status spec, plan, tasks menjadi `Done`; perbarui daftar fitur di `docs/specs/000-project/product.md`
-   [ ] **T13** — Perbarui dokumen di plan bagian 8
-   [ ] **T14** — Cek pemicu dokumen domain (`.claude/skills/sdd/references/principles.md` bagian 5). Jika fitur besar → **tanya user** sebelum membuat/mengubah dokumen domain
