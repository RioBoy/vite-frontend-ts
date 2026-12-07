# Aturan Inti

Aturan yang berlaku untuk **semua** kode di `src/` dan paling sering dilanggar. Detail lengkap (contoh kode, pola halaman, API, store, form, modal) ada di skill `gx-coding`.

> **Wajib:** sebelum membuat atau mengubah kode di `src/`, panggil skill `gx-coding` dan baca reference yang sesuai tugas dari tabel routing di `SKILL.md`. File ini hanya ringkasan, bukan pengganti reference.

Path di aturan ini dan di skill relatif terhadap `src/` (mis. `page/example/...` berarti `src/page/example/...`), kecuali file root seperti `vite.config.ts`, `.env*`, `README.md`.

## Format dan verifikasi

-   Prettier (4 spasi, single quote, tanpa titik koma, `bracketSameLine`). Format **hanya file yang diedit**: `npx prettier --write <file>`. Jangan `npm run format`.
-   Verifikasi: `npx tsc -p tsconfig.app.json --noEmit`, `npm run build`, dan `npm run check:standard -- --changed` (tanpa error; pengecualian hanya lewat `docs/standard-exceptions.md`). File yang diubah tidak boleh menambah masalah lint baru (warning `react-hooks/exhaustive-deps` dari `useEffect` dikecualikan).

## Larangan

-   Tanpa `useCallback`, `useMemo`, `memo` (React Compiler aktif). Default props hanya literal sederhana atau konstanta level modul, bukan `{ ...obj }`, `'x' + id`, atau JSX.
-   Tanpa `eslint-disable` untuk warning `useEffect`; biarkan warning-nya.
-   Maksimal 2 `useEffect` per hook/komponen; coba alternatif dulu, tanya user sebelum menambah yang ke-3 (detail: `gx-coding` → `coding-standard.md` bagian useEffect).
-   Tanpa inline style (`style={{}}`, `otherStyle`); tanya user dulu jika terasa perlu. Pengecualian: warna badge dari API lewat helper `backgroundColorAndColor<Nama>`.
-   Tanpa `any` di kode baru (`no-explicit-any` aktif); tipe Props, Response, Payload ditaruh di folder `type/`.
-   `import.meta.env` hanya dibaca di `config/env.config.ts`.
-   Jangan mendefinisikan komponen di dalam komponen lain.
-   Jangan impor dari fitur lain (`@/page/<fitur-lain>/...`); pindahkan ke `common/`.
-   Layer bersama (`common/`, `component/`, `config/`, `context/`, `helper/`, `hook/`, `param/`, `service/`, `store/`, `type/`) tidak mengimpor dari `@/page/`; tipe/param ke `common/dataPage/<domain>/` atau tipe struktural.
-   Jangan fetch manual dengan `useState` + `useEffect`; pakai `useDataListHook`, `useDataDetailHook`, atau store.

## Pola penulisan

-   Komponen: arrow function bertipe `FC<Props>`, props di-destructure dengan default, satu `export default` di bawah file. Komponen/page tanpa props ditulis `const Nama = () =>` tanpa `: FC`.
-   Callback dari parent dikumpulkan di prop `actions` (`actions.change?.()`); cek function dengan `?.()` atau `isFunction`, **bukan** `isEmpty`.
-   Prop class berawalan `className` (`classNameHeader`, bukan `headerClassName`). Prop boolean berawalan `is` / `with`.
-   Render kondisional: ternary dengan `: null`, bukan `&&`. Nilai kosong ditampilkan `'-'`.
-   Cek data dengan lodash (`isEmpty`, `isNull`, `cloneDeep`); cek hasil API dengan `isSuccess(resData)`; reset form dengan `cloneDeep(<defaultPayload>)`.
-   Update state dari nilai sebelumnya dengan bentuk fungsi (`setList((prev) => ...)`).
-   Gabung class dengan `joinClassNameHelper(...)`, bukan konkatenasi string.
-   Ikon `iconsax-react` dirender lewat `<IconBase icon={Nama} />`, bukan `<Nama />` langsung (React 19 mengabaikan `defaultProps` library).
-   Class Bootstrap 6, bukan 5: breakpoint prefix (`md:col-6`), tombol `btn-solid|btn-outline theme-<warna>`, `fg-<warna>`, `menu`/`menu-item`, `var(--gx-*)`; class BS5 ditolak checker GX18 (padanan: `docs/theme-bootstrap6.md` §4).
-   Pakai komponen di `component/` dan `common/` sebelum membuat yang baru (cek skill `design-system`).

## Penamaan singkat

-   File: `<Nama>.page.tsx`, `<Nama>.container.tsx`, `<Nama>.<subfitur>.tsx`, `<Nama>.logic.tsx`, `use<Nama>.hook.ts`, `use<Nama>.store.ts`, `<domain>.api.ts`, `<domain>.type.ts`, `<domain>.param.ts`, `<fitur>.path.ts`. Folder camelCase; folder payload bernama `param/`.
-   Handler: `_handle<Aksi>`; fungsi internal hook: `_<nama>`; nilai kembalian hook/store/context: `__<nama>` (`__list`, `__isLoading`, `__actionReload`).
-   Konstanta: modal `MD<Fitur><Nama>`, off-canvas `OC<Fitur><Nama>`, tooltip `Tooltip<Fitur><Nama>`, localStorage `LS_<NAMA>`.
-   Mengganti nama (termasuk typo) → ubah semua pemakaiannya sekaligus.

## Import

Urutan tanpa baris kosong: `react` → library pihak ketiga → `@/...` → relatif (`./`, `../`; import dari file `type` paling akhir) → `import type`. Pakai `@/` untuk file di luar modul sendiri, relatif hanya di dalam modul (`page/<fitur>/`, `component/<kategori>/`, `common/<kategori>/`, atau folder top-level lain). Path tanpa ekstensi `.ts`/`.tsx`. lodash diimpor per fungsi.

## Di mana menaruh kode baru

| Kode baru                                   | Lokasi                                                               |
| ------------------------------------------- | -------------------------------------------------------------------- |
| Hanya dipakai satu sub-fitur                | `page/<fitur>/component/<sub>/component/`                            |
| Dipakai beberapa sub-fitur dalam satu fitur | `page/<fitur>/component/` atau `page/<fitur>/common/`                |
| Dipakai beberapa fitur, domain spesifik     | `common/dataPage/<domain>/`                                          |
| Input yang ambil data dari API/store        | `common/dataForm/`                                                   |
| UI generik tanpa logika bisnis              | `component/<kategori>/`                                              |
| Tipe                                        | `type/` di folder yang sama dengan pemakainya; global di `src/type/` |
| Default payload                             | `param/` di folder yang sama; global di `src/param/`                 |
| Konstanta / ID modal / env                  | `src/config/` (kecuali `id`/key tab `CardNavTab`: literal di JSX)    |
| Endpoint & fungsi API                       | `src/service/api/<service>/` (service sendiri: root `service/api/`)  |
