# Tasks: Example Test (Lead Manage)

| Meta       |                        |
| ---------- | ---------------------- |
| No / Scope | `001` / `example-test` |
| Plan       | [plan.md](plan.md)     |
| Status     | Done                   |

> Ditulis mundur dari kode yang ada. Task yang sudah tercermin di kode dicentang.

## Persiapan

-   [x] **T1** — Type: `page/example/test/type/test.type.ts`
-   [x] **T2** — Param: `page/example/test/param/test.param.ts`
-   [x] **T3** — Config: `config/test.config.ts`
-   [x] **T4** — API: `service/api/sales/_sales.endPoint.ts`, `service/api/sales/lead.api.ts`
    -   Verifikasi: `SrvLead` → `{SALES}/leads`, `SrvLeadStatus` → `{SALES}/components/leads/statuses`
-   [x] **T5** — Store: `store/sales/useLeadStatus.store.ts`

## Implementasi

-   [x] **T6** — Component: `page/example/test/component/TestTableData.tsx`
-   [x] **T7** — Page: `page/example/test/ExampleTest.page.tsx`
-   [x] **T8** — Path `examplePath.test`, route di `App.tsx`, menu Example > Test

## Verifikasi

-   [x] **T9** — `npx tsc -p tsconfig.app.json --noEmit` lulus
-   [x] **T10** — `npm run build` lulus
-   [x] **T11** — AC1–AC5 dicocokkan dengan kode (belum dicek manual di browser)

## Penutup

-   [x] **T12** — Status `Done`
-   [x] **T13** — Dokumentasi di plan bagian 8
-   [x] **T14** — Cek pemicu dokumen domain: **bukan fitur besar** (1 halaman, tanpa perhitungan, tanpa change). Tidak perlu dokumen domain.

## Tindak Lanjut (belum dijadwalkan)

Menunggu jawaban Pertanyaan Terbuka di spec. Jika dikerjakan, buat sebagai change di `change/`.

-   [ ] Implementasi aksi hapus/edit/assignee
-   [x] Pindahkan `VITE_LINK_REDIRECT_CUSTOMER` ke `env.config.ts`; tidak didaftarkan di `.env*` karena hanya untuk halaman contoh (lihat [change/2026-12-01-checker-standar.md](change/2026-12-01-checker-standar.md))
