<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/components/data-form.md. Jangan edit manual. -->

# Data Form

Input yang datanya diambil dari API atau store: dropdown data referensi (`SelectOption<Nama>`), pilihan berhierarki (`SelectTreeOption<Nama>`), dan pencarian async (`Search<Nama>`). Semua komponen di sini **tingkat B**: didokumentasikan, tetapi tidak dirender di katalog karena butuh API atau store.

Input yang datanya ditulis di kode ada di [form](form.md).

## Cara Kerja

-   **Data dari store, bukan dari komponen.** `SelectOption<Nama>` membaca store Zustand (mis. `useBranchOffice.store.ts`); `Search<Nama>` memanggil API saat pengguna mengetik. Komponen halaman tidak memanggil API untuk mengisi dropdown.
-   **Menulis ke form context** jika `isUseHook` diisi dan komponen berada di dalam `WrapFormContext`. Tanpa itu, nilai dikirim lewat `actions.onChange`.
-   **`nameOfChange`** memanggil fungsi context dengan nama tersebut, bukan `change` biasa.
-   **`isOnlyChoose`** menyembunyikan data yang sudah dipilih (mis. daftar karyawan yang sudah ditambahkan).

**Memilih komponen:**

| Kebutuhan                               | Pakai                                      |
| --------------------------------------- | ------------------------------------------ |
| Data referensi kecil yang dipakai ulang | `SelectOption<Nama>` (buat jika belum ada) |
| Pilihan berhierarki atau "check all"    | `SelectTreeOption<Nama>`                   |
| Data besar yang harus dicari            | `Search<Nama>`                             |
| Alamat dari Google                      | `SearchPlaces`                             |

-   Jika `SelectOption<Nama>` untuk data itu sudah ada, pakai komponen itu. **Jangan** membuat dropdown baru dengan `SelectOption` biasa + pemanggilan data lokal untuk data yang sama.
-   Item terpilih dari `Search<Nama>` yang bisa lebih dari satu ditampilkan sebagai daftar `AvatarInTable` + `BtnCircleRemove`.

## Membuat `SelectOption<Nama>` Baru

1. **Store** `store/use<Nama>.store.ts` (API service sendiri) atau `store/<service>/use<Nama>.store.ts` (API service lain), mengikuti `useBranchOffice.store.ts`.
2. **Tipe** `Selected<Nama>` dan `SelectOption<Nama>Props` (turunan `BaseSelectOptionWithHookProps`) di `common/dataForm/type/dataForm.type.ts`.
3. **Komponen** `common/dataForm/SelectOption<Nama>.tsx` yang membungkus `SelectOption`, membaca store dengan `isFormatList: false`, dan menulis ke context atau `actions.onChange`.

Kode lengkapnya ada di rule `form.md` bagian "Membuat `SelectOption<Nama>`" di setiap projek.

## Cabang (Branch Office)

### `SelectOptionBranchOffice`

| File                                           | Status | Tingkat |
| ---------------------------------------------- | ------ | ------- |
| `common/dataForm/SelectOptionBranchOffice.tsx` | aktif  | B       |

Dropdown cabang perusahaan dari store `useBranchOffice` (hanya cabang yang dipublikasikan). Menjadi contoh pola `SelectOption<Nama>`.

**Pakai jika:** memilih satu atau beberapa cabang di form atau filter.

**Prop penting:** `name`, `label`, `isUseHook`, `isMulti`, `isOnlyChoose` + `branchIds`, `actions.onChange(name, value, data)`

```tsx
<SelectOptionBranchOffice
    name="companyOfficeId"
    label="Branch Office"
    isUseHook
/>
```

### `SelectTreeOptionBranchOffice`

| File                                               | Status | Tingkat |
| -------------------------------------------------- | ------ | ------- |
| `common/dataForm/SelectTreeOptionBranchOffice.tsx` | aktif  | B       |

Pilihan cabang berhierarki dengan checkbox dan "check all".

**Pakai jika:** filter banyak cabang sekaligus.

**Prop penting:** `name` (wajib), `value`, `isUseHook`, `actions.onChange(name, values)`

Catatan: komponen ini menulis ke form context setiap kali context berisi nilai, **tanpa melihat `isUseHook`**.

## Pencarian Async

Prop bersama semua `Search<Nama>`: `name` (wajib), `isUseHook`, `nameOfChange`, `keyName` (default `id`), `isEdit`, `isOnlyChoose`, `actions.onChange(name, value, detail)`.

### `SearchEmployee`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `common/dataForm/SearchEmployee.tsx` | aktif  | B       |

Cari karyawan dari service human resource. Menjadi contoh pola `Search<Nama>`.

**Pakai jika:** memilih karyawan (PIC, sales, approver).

**Prop tambahan:** `employeeIds` (dikecualikan saat `isOnlyChoose`)

```tsx
<SearchEmployee
    name="employeeId"
    isUseHook
    actions={{ onChange: _handleChooseEmployee }}
/>
```

### `SearchItemWarehouse`

| File                                      | Status | Tingkat |
| ----------------------------------------- | ------ | ------- |
| `common/dataForm/SearchItemWarehouse.tsx` | aktif  | B       |

Cari barang gudang dari service inventory.

**Prop tambahan:** `companyOfficeId`, `isAllStatus`, `isDisabledUseForSaleAndQtyEmpty`, `itemIds`

### `SearchNetworkSetting`

| File                                       | Status | Tingkat |
| ------------------------------------------ | ------ | ------- |
| `common/dataForm/SearchNetworkSetting.tsx` | aktif  | B       |

Cari pengaturan jaringan dari service network.

### `SearchProduct`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `common/dataForm/SearchProduct.tsx` | aktif  | B       |

Cari produk dari service business.

**Prop tambahan:** `isActive` (default `true`), `isOnlyGroupInternet`, `productIds`

### `SearchProductVariant`

| File                                       | Status | Tingkat |
| ------------------------------------------ | ------ | ------- |
| `common/dataForm/SearchProductVariant.tsx` | aktif  | B       |

Cari varian produk dari service business.

**Prop tambahan:** `isActive` (default `true`), `isIncludeMarkup`, `isUsePreviousSelected`

### `SearchPlaces`

| File                               | Status | Tingkat |
| ---------------------------------- | ------ | ------- |
| `common/dataForm/SearchPlaces.tsx` | aktif  | B       |

Cari alamat dengan Google Places, opsional sekaligus mengambil koordinat.

**Pakai jika:** alamat lokasi pelanggan atau aset.
**Catatan:** butuh API key Google (`VITE_GOOGLE_API_KEY`).

**Prop penting:** `withGetAddress`, `classNameInput`, `actions.onChange`, `actions.getCoordinate(lat, lng, result)`
