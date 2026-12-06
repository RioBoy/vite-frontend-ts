<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/components/general.md. Jangan edit manual. -->

# General

Komponen dasar yang dipakai di hampir semua halaman: tombol, dropdown, badge, avatar, teks dan judul, isi sel tabel, status kosong dan loading, navigasi, pencarian list, tampilan data, footer form, dan tautan.

Aturan tampilan yang berlaku untuk komponen di sini:

-   Tombol utama di halaman memakai `className="btn-sm"`.
-   Tombol aksi baris dibungkus `<div className="table-col-action">`; tombol hapus (`BtnCircleRemove`) selalu paling kiri.
-   Nilai kosong ditampilkan `-`.
-   Ikon memakai `iconsax-react` ukuran 16 untuk aksi tabel.

## Tombol

**Memilih tombol:**

| Kebutuhan                                       | Pakai                                                                  |
| ----------------------------------------------- | ---------------------------------------------------------------------- |
| Aksi utama (Add, Save, Submit)                  | `BtnPrimary`                                                           |
| Aksi sekunder (Cancel, Back, Reload)            | `BtnInfo`                                                              |
| Aksi berbahaya di form/modal                    | `BtnDanger`                                                            |
| Hapus di baris tabel atau item list             | `BtnCircleRemove`                                                      |
| Aksi lain di baris tabel                        | `ButtonTooltipWithActionLogic` ([common](common.md)) atau `BtnCircle*` |
| Tombol dengan warna/isi yang benar-benar khusus | `BtnBase`                                                              |

### `BtnPrimary`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol aksi utama berwarna kuning brand. Satu tombol utama per area.

**Pakai jika:** aksi utama halaman, form, atau modal.
**Jangan pakai jika:** aksi sekunder (pakai `BtnInfo`), atau sudah ada tombol utama lain di area yang sama.

**Prop penting:** `handle`, `type`, `isLoading`, `isDisabled`, `isOutline`, `className`

Catatan: varian `isOutline` menghasilkan teks kuning di atas putih dengan kontras rendah; hindari untuk teks penting.

```tsx
<BtnPrimary className="btn-sm" isLoading={isLoading} handle={_handleSubmit}>
    Save
</BtnPrimary>
```

### `BtnInfo`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol sekunder berwarna abu netral.

**Pakai jika:** Cancel, Back, Reload, atau aksi pendamping tombol utama.

**Prop penting:** `handle`, `isOutline`, `isLoading`, `isDisabled`, `className`

```tsx
<BtnInfo className="btn-sm" handle={_handleBack}>
    Back
</BtnInfo>
```

### `BtnDanger`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol merah untuk aksi berbahaya.

**Pakai jika:** konfirmasi hapus/void di dalam modal atau form.
**Jangan pakai jika:** ikon hapus di baris tabel (pakai `BtnCircleRemove`).

**Prop penting:** `handle`, `isOutline`, `isLoading`, `isDisabled`

### `BtnBase`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol dasar tanpa warna; menjadi dasar semua tombol lain. Menampilkan spinner saat `isLoading`.

**Pakai jika:** tombol dengan class khusus yang tidak tersedia di tombol lain.
**Jangan pakai jika:** salah satu tombol di atas sudah cukup.

**Prop penting:** `className`, `handle`, `type`, `isLoading`, `isDisabled`

### `BtnTooltip`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol dengan tooltip Bootstrap. Dipakai di dalam komponen lain; untuk aksi baris tabel pakai `ButtonTooltipWithActionLogic`.

**Prop penting:** `id`, `title`, `placement`, `actions.click` (wajib)

### `BtnCircleRemove`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol bulat kecil dengan ikon tempat sampah. **Default untuk semua aksi hapus** di tabel, item list, dan item form.

**Pakai jika:** hapus baris atau item. Letakkan paling kiri di antara tombol aksi.

**Prop penting:** `actions.remove`

```tsx
<div className="table-col-action">
    <BtnCircleRemove actions={{ remove: () => actionsRemove.chooseData(vm) }} />
</div>
```

### `BtnCircleEdit`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol bulat kecil dengan ikon edit.

**Prop penting:** `actions.edit`

### `BtnCircleDetail`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol bulat kecil dengan ikon mata (lihat detail).

**Pakai jika:** detail dibuka lewat tombol, hanya jika dipilih saat menyusun spec. Default membuka detail adalah klik baris ([patterns](../patterns.md#1-memilih-wadah)).

**Prop penting:** `actions.click`

### `BtnCirclePrint`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol bulat kecil dengan ikon cetak.

**Prop penting:** `actions.click`

### `BtnCircleSend`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol bulat kecil dengan ikon kirim.

**Prop penting:** `actions.click`

### `BtnCircleVoid`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol bulat kecil merah muda dengan ikon larangan, untuk membatalkan transaksi (void).

**Prop penting:** `actions.click`

### `BtnCircleCancel`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Button.tsx` | aktif  | A       |

Tombol bulat kecil untuk membatalkan (cancel) data.

**Prop penting:** `actions.click`

### `IconButtonEdit`

| File                               | Status | Tingkat |
| ---------------------------------- | ------ | ------- |
| `component/general/IconButton.tsx` | aktif  | A       |

Tombol ikon edit tanpa latar penuh, untuk tempat sempit (mis. di samping teks).

**Prop penting:** `actions.edit`, `iconSize`, `disabled`

### `IconButtonRemove`

| File                               | Status | Tingkat |
| ---------------------------------- | ------ | ------- |
| `component/general/IconButton.tsx` | aktif  | A       |

Tombol ikon hapus tanpa latar penuh, untuk tempat sempit.

**Jangan pakai jika:** hapus di baris tabel atau item list (pakai `BtnCircleRemove`).

**Prop penting:** `actions.remove`, `iconSize`, `disabled`

### `IconBtnCopy`

| File                               | Status | Tingkat |
| ---------------------------------- | ------ | ------- |
| `component/general/IconButton.tsx` | aktif  | A       |

Tombol ikon salin kecil berbentuk bulat.

**Jangan pakai jika:** menyalin ID/kode dengan umpan balik; pakai `ButtonWithActionCopyLogic` ([common](common.md)).

**Prop penting:** `actions.handle`

### `IconButtonArrowRight`

| File                               | Status | Tingkat |
| ---------------------------------- | ------ | ------- |
| `component/general/IconButton.tsx` | lama   | A       |

Tombol ikon panah kanan. Tidak dipakai di projek mana pun (inventaris 2026-11-29); jangan dipakai di kode baru.

## Dropdown

### `DropdownBtnPrimary`

| File                             | Status | Tingkat |
| -------------------------------- | ------ | ------- |
| `component/general/Dropdown.tsx` | aktif  | A       |

Tombol utama yang membuka menu pilihan.

**Pakai jika:** satu tombol utama dengan beberapa varian aksi, mis. Export (Excel, PDF).

**Prop penting:** `title`, `icon` + `isIcon`, `isOutline`, `disabled`, `children` (item `<li>`), `classNameBtn` (class tombol), `classNameDropdownMenu`

```tsx
<DropdownBtnPrimary title="Export" classNameBtn="btn-sm">
    <li>
        <button className="dropdown-item" onClick={_handleExportExcel}>
            Excel
        </button>
    </li>
</DropdownBtnPrimary>
```

### `DropdownBtnInfo`

| File                             | Status | Tingkat |
| -------------------------------- | ------ | ------- |
| `component/general/Dropdown.tsx` | aktif  | A       |

Versi sekunder (abu netral) dari `DropdownBtnPrimary`.

**Prop penting:** `title`, `icon`, `isOutline`, `disabled`, `children`

### `MenuIconDropDown`

| File                             | Status | Tingkat |
| -------------------------------- | ------ | ------- |
| `component/general/Dropdown.tsx` | aktif  | A       |

Ikon titik tiga yang membuka menu aksi.

**Pakai jika:** aksi baris yang banyak atau jarang dipakai, sehingga tidak muat sebagai tombol. Tombol pemicunya tidak boleh ikut membuka detail baris.

**Prop penting:** `children` (item menu), `icon`, `classNameBtn`, `classNameDropdownMenu`

## Badge

### `BadgeStatusGeneral`

| File                          | Status | Tingkat |
| ----------------------------- | ------ | ------- |
| `component/general/Badge.tsx` | aktif  | A       |

Badge status yang warnanya ditentukan dari luar.

**Pakai jika:** warna status, prioritas, atau tipe **dikirim oleh API**. Satu-satunya pemakaian inline style yang disetujui (`otherStyle`), lewat helper `backgroundColorAndColor<Nama>`.
**Jangan pakai jika:** warna statis yang ditentukan frontend; pakai `BadgeStatus` ([common](common.md)) dengan konfigurasi warna.

**Prop penting:** `children`, `otherStyle`, `inTable`, `isRounded`

```tsx
<BadgeStatusGeneral otherStyle={{ ...backgroundColorAndColorPriority(vm) }}>
    {vm.priority?.name || '-'}
</BadgeStatusGeneral>
```

### `BadgeActiveOrInactive`

| File                          | Status | Tingkat |
| ----------------------------- | ------ | ------- |
| `component/general/Badge.tsx` | aktif  | A       |

Badge "Active" / "Inactive" dari nilai boolean.

**Prop penting:** `value`

### `BadgeYesOrNo`

| File                          | Status | Tingkat |
| ----------------------------- | ------ | ------- |
| `component/general/Badge.tsx` | aktif  | A       |

Badge "Yes" / "No" dari nilai boolean.

**Prop penting:** `value`

### `BadgeRequired`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | lama   | A       |

Badge bertuliskan "Required". Tidak dipakai di projek mana pun (inventaris 2026-11-29); untuk tanda wajib pakai `TextRequired` atau prop `required` di input.

## Avatar

### `AvatarInTable`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Avatar.tsx` | aktif  | A       |

Avatar kecil dengan nama dan keterangan di sampingnya. Cara standar menampilkan **orang dan aktivitas**.

**Pakai jika:** nama user/karyawan, kolom created by / updated by (nama + waktu), di tabel maupun detail.
**Catatan:** jika nama kosong, title default "By System". Jika data orang dan waktu sama-sama tidak ada, tampilkan `-`.

**Prop penting:** `title`, `subTitle`, `src`, `isSmall`, `isUseDefaultTextEllipsis`

```tsx
<AvatarInTable
    {...objectAvatarTitle(vm.createdBy)}
    subTitle={vm.createdAt || ''}
    isSmall
/>
```

### `AvatarCardCircle`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Avatar.tsx` | aktif  | A       |

Foto profil bulat dengan judul dan keterangan.

**Pakai jika:** header profil atau kartu orang.

**Prop penting:** `src`, `srcDefault`, `title`, `subTitle`, `badge`

### `AvatarCardBox`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Avatar.tsx` | aktif  | A       |

Gambar kotak (foto produk, dokumen) dengan efek zoom saat hover dan aksi klik.

**Prop penting:** `src`, `srcDefault`, `isUseHoverZoom`, `actions.click`, `classNameImg`

### `AvatarCardBoxNoImage`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/general/Avatar.tsx` | aktif  | A       |

Pengganti `AvatarCardBox` saat gambar tidak ada.

**Prop penting:** `title`, `classNameImg`

## Teks dan Judul

### `PageTitle`

| File                              | Status | Tingkat |
| --------------------------------- | ------ | ------- |
| `component/general/PageTitle.tsx` | aktif  | A       |

Judul halaman (h1) dengan teks kedua opsional.

**Pakai jika:** halaman dengan tab (`PageTitle` lalu `CardNavTab`) atau halaman detail terpisah.
**Jangan pakai jika:** halaman list biasa (judul ada di `CardListData`) atau form terpisah (pakai `NavBreadcrumb`).

**Prop penting:** `title`, `second`

```tsx
<div className="mb-4">
    <PageTitle title="Setting General" />
</div>
```

### `TabTitle`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/general/TitleGeneral.tsx` | aktif  | A       |

Judul di dalam isi tab (16px, tebal 500).

**Prop penting:** `title`, `className`

### `TitleOfTab`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | aktif  | A       |

Judul antar section di dalam detail, mis. "Activity Log".

**Prop penting:** `title`, `className`

### `ContentTitle`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | lama   | A       |

Judul konten (h2). Tidak dipakai di projek mana pun, dan namanya sama dengan `ContentTitle` di `TitleGeneral.tsx`; jangan dipakai di kode baru.

### `ContentTitle`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/general/TitleGeneral.tsx` | lama   | A       |

Duplikat `ContentTitle` di `TextDefault.tsx`. Tidak dipakai di projek mana pun; kandidat dihapus di boilerplate.

### `TextRequired`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | aktif  | A       |

Teks label dengan tanda bintang merah untuk isian wajib.

**Pakai jika:** label wajib di luar komponen form (komponen form sudah punya prop `required`).

**Prop penting:** `title`, `isRequired`

### `TextTrueOrFalse`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | aktif  | A       |

Ikon dan teks Yes/No dari nilai boolean; menampilkan `-` jika nilai bukan boolean.

**Pakai jika:** nilai boolean di sel tabel atau detail tanpa badge.

**Prop penting:** `value`, `textTrue`, `textFalse`, `isWithIcon`, `isWithText`

### `TextWithLabel`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | aktif  | A       |

Label kecil di atas nilai.

**Pakai jika:** satu pasangan label–nilai di kartu atau header.

**Prop penting:** `label`, `text`, `classNameLabel`, `classNameText`

### `TextMoreLess`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/general/TextMoreLess.tsx` | aktif  | A       |

Teks panjang yang dipotong dengan tombol "more"/"less".

**Pakai jika:** deskripsi panjang di tabel atau kartu.

**Prop penting:** `text` (wajib), `maxLength` (default 100)

## Isi Sel Tabel

### `TblPointData`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/general/TablePartial.tsx` | aktif  | A       |

Pasangan label kecil dan nilai di dalam sel tabel.

**Pakai jika:** satu sel berisi beberapa informasi berlabel.

**Prop penting:** `title`, `value` atau `children`, `isTextSmall`, `isRequiredText`

```tsx
<td>
    <TblPointData title="Customer" value={vm.customer?.name || '-'} />
    <TblPointData title="Phone" value={vm.phone || '-'} />
</td>
```

### `TblLineFirst`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/general/TablePartial.tsx` | aktif  | A       |

Baris teks utama di sel tabel.

**Prop penting:** `value` atau `children`, `className`

### `TblLineFirstPrimary`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/general/TablePartial.tsx` | aktif  | A       |

Baris teks utama berwarna brand, mis. nomor atau kode.

**Prop penting:** `value` atau `children`

### `TblLineSecond`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/general/TablePartial.tsx` | aktif  | A       |

Baris teks kedua (13px, abu) di bawah `TblLineFirst`.

**Prop penting:** `value` atau `children`

### `TextOnTable`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/general/TablePartial.tsx` | aktif  | A       |

Satu baris tabel penuh berisi teks di tengah, mis. "Loading..". Dipakai di dalam komponen tabel.

**Prop penting:** `colSpan`, `text`

### `TextInTable`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | aktif  | A       |

Satu baris tabel penuh berisi teks di tengah, dengan class sel yang bisa diatur.

**Prop penting:** `colSpan`, `text`, `classNameTd`, `classNameText`

### `NotAvailableInTable`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | aktif  | A       |

Baris tabel penuh bertuliskan "Not Available" saat data kosong.

**Prop penting:** `colSpan`

## Kosong dan Loading

Untuk area data, pakai komponen di [loading](loading.md) atau logika tabel di [common](common.md) lebih dulu. Komponen di bawah adalah bentuk teks sederhananya.

### `NotAvailable`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | aktif  | A       |

Teks "Not Available" di tengah area saat data kosong.

**Catatan:** akan diganti `EmptyState` setelah port UI Refresh ke boilerplate.

**Prop penting:** `text`, `isCard`, `className`

### `NotAvailableWithLink`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | aktif  | A       |

Teks "Not Available · Please create new" dengan tombol Add New.

**Pakai jika:** data kosong dan pengguna bisa langsung menambah data.

**Prop penting:** `action.handleAdd`, `isAdd`, `classNameBtn`

### `Loading`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | aktif  | A       |

Teks "Loading..." di tengah area, dengan spinner opsional.

**Prop penting:** `withSpinner`, `text`

### `TextIconLoading`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `component/general/TextDefault.tsx` | aktif  | A       |

Teks yang berganti menjadi spinner saat proses berjalan. Dipakai di dalam tombol.

**Prop penting:** `name`, `isAction`

```tsx
<button type="submit" className="btn btn-sm btn-primary">
    <TextIconLoading name="Save" isAction={isLoading} />
</button>
```

## Navigasi

### `NavBreadcrumb`

| File                                  | Status | Tingkat |
| ------------------------------------- | ------ | ------- |
| `component/general/NavBreadcrumb.tsx` | aktif  | A       |

Breadcrumb (List → Add/Edit/Detail).

**Pakai jika:** halaman form atau detail terpisah. Bawa state pencarian list supaya filter tidak ter-reset saat kembali.

**Prop penting:** `navs` (`{ name, url?, actions? }[]`), `className`

```tsx
<NavBreadcrumb
    navs={[{ name: 'Invoice', url: invoicePath.main }, { name: 'Add' }]}
/>
```

### `Pagination`

| File                               | Status | Tingkat |
| ---------------------------------- | ------ | ------- |
| `component/general/Pagination.tsx` | aktif  | A       |

Navigasi halaman list.

**Pakai jika:** list dengan halaman. Tampilkan hanya jika `isShowPagination(...)` bernilai true.

**Prop penting:** `pagination` (pakai `configDefaultPagination`), `onMove(page)` (wajib)

```tsx
{
    isShowPagination(__isLoading, __list, __pagination) ? (
        <Pagination
            pagination={configDefaultPagination(__pagination, 'totalPage')}
            onMove={__actionPagination}
        />
    ) : null
}
```

### `LoadMore`

| File                             | Status | Tingkat |
| -------------------------------- | ------ | ------- |
| `component/general/LoadMore.tsx` | aktif  | A       |

Tombol "Load More" untuk memuat data berikutnya.

**Pakai jika:** infinite scroll (`isLoadMore: true`). Untuk list biasa pakai `Pagination`.

**Prop penting:** `pagination`, `isLoading`, `action.onMove(page)` (wajib), `title`

## Pencarian List

### `AdvanceSearch`

| File                                  | Status | Tingkat |
| ------------------------------------- | ------ | ------- |
| `component/general/AdvanceSearch.tsx` | aktif  | B       |

Bar pencarian list: input teks, rentang tanggal, cabang, status, dan tombol filter lanjutan (modal).

**Pakai jika:** pencarian di halaman list standar.
**Catatan:** akan diganti `FilterBar` + `Chip` + `DateRangeFilter` setelah port UI Refresh ke boilerplate. Tidak dirender di katalog karena field cabang dan status membaca store.

**Prop penting:** `formRequest` (wajib, biasanya `__search`), `actions`, `isBranchOffice`, `statusList`, `baseContent`, `advanceContent`

```tsx
<AdvanceSearch
    formRequest={__search}
    actions={{
        change: __actionChange,
        pagination: __actionPagination,
        clear: __actionClear,
    }}
    isBranchOffice={false}
/>
```

## Tampilan Data

### `HorizontalDataPreview`

| File                                          | Status | Tingkat |
| --------------------------------------------- | ------ | ------- |
| `component/general/HorizontalDataPreview.tsx` | aktif  | A       |

Label dan nilai berdampingan dalam satu baris.

**Prop penting:** `title`, `content`, `subTitle`

### `VerticalDataPreview`

| File                                        | Status | Tingkat |
| ------------------------------------------- | ------ | ------- |
| `component/general/VerticalDataPreview.tsx` | aktif  | A       |

Label di atas nilai, untuk section detail singkat.

**Pakai jika:** detail singkat di modal (`ModalMiddle` + `VerticalDataPreview`).

**Prop penting:** `title`, `content`, `subTitle`

### `AccordionWrapper`

| File                              | Status | Tingkat |
| --------------------------------- | ------ | ------- |
| `component/general/Accordion.tsx` | aktif  | A       |

Pembungkus sekelompok item accordion.

**Prop penting:** `id`, `children`

### `AccordionItem`

| File                              | Status | Tingkat |
| --------------------------------- | ------ | ------- |
| `component/general/Accordion.tsx` | aktif  | A       |

Satu item accordion yang bisa dibuka-tutup.

**Pakai jika:** informasi panjang yang tidak perlu terlihat sekaligus, mis. FAQ atau rincian per bagian.

**Prop penting:** `idParent`, `idItem`, `title` atau `customTitle`, `show`, `classNameBody`

```tsx
<AccordionWrapper id="accordionExample">
    <AccordionItem idParent="accordionExample" idItem="itemOne" title="Detail">
        ...
    </AccordionItem>
</AccordionWrapper>
```

## Footer Form

### `FooterSubmit`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/general/FooterSubmit.tsx` | aktif  | A       |

Footer form dengan tombol Cancel dan Submit, plus slot kiri untuk informasi (mis. total).

**Pakai jika:** halaman form terpisah, atau aksi massal (jumlah data terpilih di kiri).

**Prop penting:** `nameSubmit`, `handleCancel`, `isLoading`, `isHideCancel`, `customContentRight`, `contentColumnLeft`

```tsx
<FooterSubmit
    nameSubmit="Save"
    isLoading={isLoading}
    handleCancel={_handleBack}
/>
```

## Tautan

### `HyperLink`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/_customDev/HyperLink.tsx` | aktif  | A       |

Tautan `<a>` ke URL, bisa dibuka di tab baru, atau dicegah navigasinya untuk menjalankan aksi.

**Prop penting:** `url`, `isOpenNewTab`, `isOverrideUrl`, `actions.click`

### `LocalHyperLink`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/_customDev/HyperLink.tsx` | aktif  | A       |

Tautan internal antar halaman aplikasi (react-router).

**Jangan pakai jika:** seluruh baris tabel sudah bisa diklik untuk membuka detail.

**Prop penting:** `url` (wajib), `isOpenNewTab`

### `PreviewFileLink`

| File                                       | Status | Tingkat |
| ------------------------------------------ | ------ | ------- |
| `component/_customDev/PreviewFileLink.tsx` | aktif  | A       |

Tautan "Show File": gambar dan PDF dibuka di modal preview, file lain di tab baru.

**Prop penting:** `url` (wajib), `text`, `modalId`, `modalTitle`

## Lainnya

### `HoverZoom`

| File                              | Status | Tingkat |
| --------------------------------- | ------ | ------- |
| `component/general/HoverZoom.tsx` | aktif  | A       |

Lapisan ikon zoom yang muncul di atas gambar saat hover. Dipakai di dalam komponen gambar (mis. `AvatarCardBox`).

**Prop penting:** `className`

### `FooterBranding`

| File                                   | Status | Tingkat |
| -------------------------------------- | ------ | ------- |
| `component/general/FooterBranding.tsx` | aktif  | A       |

Footer hak cipta GX ONE dan tautan GlobalXtreme di bagian bawah layout.

**Catatan:** tahun ditulis tetap (2024) di kode.
