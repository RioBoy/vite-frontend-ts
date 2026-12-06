<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/components/loading.md. Jangan edit manual. -->

# Loading

Indikator saat data atau halaman sedang dimuat. Teks loading sederhana (`Loading`, `TextIconLoading`) ada di [general](general.md).

State loading mengikuti [foundations](../foundations.md#9-state-wajib): loading pertama menampilkan indikator di area data; loading ulang sebaiknya tetap menampilkan isi lama.

**Memilih indikator:**

| Kebutuhan                                  | Pakai                 |
| ------------------------------------------ | --------------------- |
| Area data yang bisa loading atau kosong    | `LoadingNotAvailable` |
| Area data yang hanya perlu "Please wait"   | `LoadingInPage`       |
| Spinner kecil di dalam tombol atau teks    | `LoadingSpinner`      |
| Fallback saat memuat halaman/komponen lazy | `LoadingSuspense`     |

> Pola pilot UI Refresh mengganti indikator teks dengan skeleton (`SkeletonList`) yang bentuknya menyerupai isi. Komponen itu belum ada di boilerplate ([patterns](../patterns.md#4-pola-pilot-ui-refresh)).

### `LoadingNotAvailable`

| File                                        | Status | Tingkat |
| ------------------------------------------- | ------ | ------- |
| `component/loading/LoadingNotAvailable.tsx` | aktif  | A       |

Satu komponen untuk dua keadaan: "Please wait" dengan spinner saat loading, lalu teks "Not Available" jika data kosong.

**Pakai jika:** area data (detail, section) yang bisa sedang dimuat atau kosong.
**Catatan:** akan diganti `SkeletonList` / `SidePeek isLoading` setelah port UI Refresh ke boilerplate.

**Prop penting:** `isLoading` (wajib), `title` (default `Not Available`), `isCard`

```tsx
{
    __isLoading || isEmpty(__detail) ? (
        <LoadingNotAvailable isLoading={__isLoading} />
    ) : (
        <DetailContent detail={__detail} />
    )
}
```

### `LoadingInPage`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/loading/LoadingPage.tsx` | aktif  | A       |

Kotak putih bertuliskan "Please wait" dengan spinner.

**Pakai jika:** area yang hanya perlu menunggu, tanpa keadaan kosong.
**Catatan:** nama file `LoadingPage.tsx`, nama komponen `LoadingInPage`. Akan diganti `SkeletonList` / `SidePeek isLoading` setelah port UI Refresh ke boilerplate.

```tsx
{
    __isLoading ? <LoadingInPage /> : <ExampleList list={__list} />
}
```

### `LoadingSpinner`

| File                                   | Status | Tingkat |
| -------------------------------------- | ------ | ------- |
| `component/loading/LoadingSpinner.tsx` | aktif  | A       |

Spinner kecil Bootstrap dengan teks tersembunyi untuk pembaca layar. Dipakai `BtnBase` saat `isLoading`.

**Pakai jika:** indikator kecil di samping teks atau di dalam tombol custom.

### `LoadingSuspense`

| File                                    | Status | Tingkat |
| --------------------------------------- | ------ | ------- |
| `component/loading/LoadingSuspense.tsx` | aktif  | A       |

Pembungkus `Suspense` React dengan fallback teks "Loading...".

**Pakai jika:** membungkus komponen yang di-load secara lazy di luar route (route sudah memakai `SuspenseLayout`).

**Prop penting:** `children`
