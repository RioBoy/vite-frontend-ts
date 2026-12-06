# Katalog Komponen

Daftar lengkap komponen (fungsi, status `aktif`/`lama`/`diganti`, kapan dipakai, prop penting) ada di **skill `design-system`** (`.claude/skills/design-system/`, salinan dari repo `gxone-design-system`). Cari di sana sebelum membuat komponen baru: mulai dari `references/components-index.md`, lalu bagian kategorinya.

File ini hanya berisi yang **tidak ada di skill**: cara kerja form context, komponen yang hanya ada di project ini, dan catatan perilaku yang sering salah. Nomor bagian dipertahankan karena dirujuk spec dan rule lain.

-   Prop lengkap dan default: baca file komponen dan tipe di `src/<path>` (folder `type/` masing-masing). Komponen di project bisa berbeda dari boilerplate; yang dipakai adalah versi di `src/`.
-   Cara membuat komponen baru: [component.md](component.md). Memilih wadah dan menyusun halaman: [composition.md](composition.md) dan skill (`references/patterns.md`).
-   Komponen generik baru di project dicatat di bagian yang sesuai di file ini sampai masuk ke design system.

## 0. Cara Kerja Form Context

Hampir semua komponen `Form*`, `SelectOption*`, dan `Search*` membaca nilai dari `WrapFormContext` berdasarkan prop `name`.

```tsx
<WrapFormContext
    formRequest={formRequest}
    actions={{ change: nestedForm._handleChange }}>
    <FormInput name="fullName" label="Full Name" />
</WrapFormContext>
```

-   `useHookContextForm()` mengembalikan `{ __value, __handleChange, __actions }`. **Melempar error jika dipakai di luar `WrapFormContext`**, jadi komponen `Form*` yang memakainya wajib berada di dalam wrapper.
-   `useComponentInputConfigHook(ctx, onChange, name, value)`:
    -   Tanpa `actions.onChange` → nilai dari `ctx.__value[name]`, perubahan lewat `ctx.__handleChange`.
    -   Dengan `actions.onChange` → komponen menjadi controlled: nilai dari prop `value`, perubahan lewat callback.
-   `nameOfChange`: memanggil `ctx.__actions[nameOfChange](...)` alih-alih `change`. Daftarkan fungsi tambahan lewat `actions` di `WrapFormContext` (atau `actions.other` di `ModalWithActionFormCRUDLogic`).

## 1. `component/form`

Lihat skill `design-system`: `references/components/form.md`.

## 2. `common/dataForm` — Input dengan Data dari Store / API

Komponen bersama (`SelectOptionBranchOffice`, `SelectTreeOptionBranchOffice`, `Search<Nama>`): skill `design-system`, `references/components/data-form.md`.

Saat memilih di `SelectOption*`: jika `isUseHook` dan form context tidak kosong → `ctx.__actions[nameOfChange]` (jika diisi) atau `ctx.__handleChange`. Selain itu → `actions.onChange`.

| Komponen                       | Catatan                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SelectTreeOptionBranchOffice` | `name` (wajib), `value`, `isUseHook = false`, `actions.onChange(name, values)`. `treeCheckable = true`. Menulis ke context jika `ctx.__value` tidak kosong, **tanpa melihat `isUseHook`**                                                                                                                                                                                                                                                                                     |
| `SearchServiceLocation`        | Cari service location (service customer, `BASE_API_CUSTOMER`), minimal 3 karakter, mendukung tempel (paste) Location ID. `name`, `isUseHook = false`, `nameOfChange`, `isEdit` + `dataServiceLocation` (cari dan pilih otomatis saat edit), `isUseDataServiceLocToHandle`, `isUseTerminate`, `actions.onChange(name, value, data)`, `actions.onSetSelected(data)`. `renderOption(option)` untuk mengganti isi item dropdown (default: Location ID, nama customer, Circuit ID) |
| `SelectOptionColor`            | Pilih warna dari setting color mapping service business (store `store/business/useSettingGroupColorMapping.store`). Opsi dikelompokkan per grup warna, label opsi berupa badge berwarna. `name`, `value` (id warna), `isUseHook = false`, `nameOfChange`, `isClearable = true`, `actions.onChange(name, value, data)` (`data` = `SelectedColor`: `value`, `label`, `backgroundColor`, `color`)                                                                                |

Membuat `SelectOption<Nama>` baru: ikuti [form.md](form.md) bagian "Membuat `SelectOption<Nama>`". `SelectOption<Nama>` milik project dicatat di bagian ini (sumber data dan prop penting).

## 3. `component/general`

Lihat skill `design-system`: `references/components/general.md`.

| Komponen   | File                             | Fungsi                                                                                   |
| ---------- | -------------------------------- | ---------------------------------------------------------------------------------------- |
| `IconBase` | `component/general/IconBase.tsx` | Render ikon `iconsax-react` (`<IconBase icon={Trash} />`); wajib di React 19, lihat GX17 |

## 4. `component/card`

Lihat skill `design-system`: `references/components/card.md`.

## 5. `component/modal`

Lihat skill `design-system`: `references/components/modal-offcanvas.md`. Cara membuka dan state CRUD: [modal-offcanvas.md](modal-offcanvas.md).

## 6. `component/offCanvas`

Lihat skill `design-system`: `references/components/modal-offcanvas.md`.

## 7. `component/layout`, `loading`, `wrapping`, `_customDev`

Lihat skill `design-system`: `references/components/structure.md`, `references/components/loading.md`.

## 8. Komponen Berlogika (Paling Sering Dipakai)

`AdvanceSearch`, `TableThemeLogic`, `ModalWithActionFormCRUDLogic`, `OffCanvasWithActionFormCRUDLogic`, `ConfirmRemoveListLogic`, `ButtonTooltipWithActionLogic`: skill `design-system`, `references/components/general.md` (`AdvanceSearch`) dan `references/components/common.md`.

## 9. Preview dan Upload File (`common/misc`)

Lihat skill `design-system`: `references/components/common.md` dan `references/components/form.md` (`FormUploadFile`).

## 10. `common/misc` Lainnya

Lihat skill `design-system`: `references/components/common.md`.
