# Plan: <Nama Fitur>

| Meta       |                    |
| ---------- | ------------------ |
| No / Scope | `NNN` / `<scope>`  |
| Spec       | [spec.md](spec.md) |
| Status     | Review             |
| Dibuat     | YYYY-MM-DD         |

> Plan menjawab **bagaimana** spec dipetakan ke struktur `src/`. Path di dokumen ini relatif terhadap `src/`.
> Rujukan: `.claude/skills/gx-coding/references/folder-structure.md` (lokasi), `.claude/skills/gx-coding/references/coding-standard.md` (nama), `.claude/skills/gx-coding/references/` (pola: `page`, `tab`, `form`, `modal-offcanvas`, `composition`), `.claude/skills/gx-coding/references/api-state-data-flow.md` (data).

## 1. Ringkasan Pendekatan

<!-- 2–5 kalimat. Pattern yang dipakai dan alur render utama, mis. Page → MainLayout (card/table) → OffCanvasDetail. -->

## 2. File Map

Tandai `baru` atau `ubah`.

| Layer      | File                                                                   | Baru/Ubah | Isi                                |
| ---------- | ---------------------------------------------------------------------- | --------- | ---------------------------------- |
| Type       | `page/<fitur>/type/<fitur>.type.ts`                                    | baru      | Props, `XxxResponse`, `XxxPayload` |
| Param      | `page/<fitur>/param/<fitur>.param.ts`                                  | baru      | Default search/payload             |
| Config     | `config/<fitur>.config.ts`                                             | baru      | Status, `IS_XXX`, style badge      |
| Config ID  | `config/modal.config.ts` / `offCanvas.config.ts` / `tooltip.config.ts` | ubah      | `MD...`, `OC...`, `Tooltip...`     |
| Endpoint   | `service/api/<service>/_<service>.endPoint.ts`                         | ubah      | `Srv<Nama>`                        |
| API        | `service/api/<service>/<domain>.api.ts`                                | baru      | `api<Nama>` / fungsi tunggal       |
| Store      | `store/use<Nama>.store.ts`                                             | -         | Hanya jika data referensi          |
| Hook fitur | `page/<fitur>/hook/use<Nama>.hook.ts`                                  | -         | Hanya jika state kompleks          |
| Component  | `page/<fitur>/component/...`                                           | baru      |                                    |
| Page       | `page/<fitur>/<Fitur>.page.tsx`                                        | baru      |                                    |
| Path       | `path/<fitur>.path.ts`                                                 | baru      | `objectPathMenu('<url>')`          |
| Route      | `App.tsx`                                                              | ubah      | `lazy()` + `SuspenseLayout`        |
| Menu       | `component/layout/_menu/Main.menu.tsx`                                 | ubah      |                                    |
| Permission | `config/access.config.ts`                                              | ubah      | Jika permission sudah aktif        |

## 3. Komponen yang Dipakai Ulang

| Kebutuhan di spec | Komponen yang ada | Catatan |
| ----------------- | ----------------- | ------- |
|                   |                   |         |

## 4. Komponen Baru

| Komponen | Lokasi | Alasan tidak memakai yang ada |
| -------- | ------ | ----------------------------- |
|          |        |                               |

## 5. Data dan State

| Data | Sumber                            | Disimpan di                            | Kapan di-reload |
| ---- | --------------------------------- | -------------------------------------- | --------------- |
|      | API / store / context / URL param | `useDataListHook` / `useState` / store |                 |

## 6. Mapping Aturan Bisnis

| Aturan (spec bagian 7) | Diimplementasikan di | Fungsi |
| ---------------------- | -------------------- | ------ |
|                        |                      |        |

## 7. Dampak Komponen Shared

<!-- Wajib diisi jika mengubah component/, common/, hook/base/, helper/base/, config/base/. Tulis "Tidak ada" jika tidak mengubah. -->

| Komponen | Perubahan | Dipakai di (hasil grep) | Risiko | Mitigasi |
| -------- | --------- | ----------------------- | ------ | -------- |
|          |           |                         |        |          |

## 8. Dokumentasi yang Perlu Diperbarui

-   [ ] `.claude/skills/gx-coding/references/catalog.md` (jika ada komponen generik baru)
-   [ ] `docs/<service>-feature.md` (jika sudah ada)
-   [ ] `docs/glossary.md` / `docs/<domain>-logic.md` (jika sudah ada)
-   [ ] `docs/specs/000-project/architecture.md` (base API, permission, menu, store baru)

## 9. Risiko dan Catatan

-
