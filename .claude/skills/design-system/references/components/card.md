<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/components/card.md. Jangan edit manual. -->

# Card

Wadah konten: card halaman list, card section, tab, preview, catatan, angka ringkasan, dan slider.

Aturan yang berlaku untuk semua card:

-   **Tidak ada card di dalam card.** Kelompokkan dengan spacing lebih dulu; card hanya untuk memisahkan area yang berbeda fungsi.
-   `CardNavTab` sudah berupa card; jangan dibungkus `Card` atau `CardListData`.
-   Section di dalam form memakai `Card`, bukan `CardListData`.

**Memilih card:**

| Kebutuhan                              | Pakai          |
| -------------------------------------- | -------------- |
| Pembungkus halaman list (judul + aksi) | `CardListData` |
| Section di form atau detail            | `Card`         |
| Beberapa tab dalam satu halaman        | `CardNavTab`   |
| Item yang bisa diklik (kartu pilihan)  | `CardPreview`  |
| Teks panjang (catatan, deskripsi)      | `CardNotes`    |
| Angka ringkasan dengan ikon            | `CardCount`    |

### `CardListData`

| File                              | Status | Tingkat |
| --------------------------------- | ------ | ------- |
| `component/card/CardListData.tsx` | aktif  | A       |

Card level halaman untuk list: judul di kiri, slot tombol di kanan, isi (pencarian, tabel, pagination) di bawahnya.

**Pakai jika:** halaman list standar.
**Jangan pakai jika:** section di form (pakai `Card`) atau pembungkus `CardNavTab`.
**Catatan:** akan diganti `PageHeader` sebagai pembungkus halaman list setelah port UI Refresh ke boilerplate.

**Prop penting:** `title`, `componentAction` (tombol kanan atas), `isStickySearch`, `children`

```tsx
<CardListData
    title="Invoice"
    componentAction={<BtnPrimary className="btn-sm" handle={_handleToAdd}>Add New</BtnPrimary>}>
    <AdvanceSearch formRequest={__search} actions={...} />
    <InvoiceTable list={__list} isLoading={__isLoading} />
</CardListData>
```

### `Card`

| File                      | Status | Tingkat |
| ------------------------- | ------ | ------- |
| `component/card/Card.tsx` | aktif  | A       |

Card dasar dengan judul opsional.

**Pakai jika:** section di form panjang, info utama di halaman detail, atau area yang berbeda fungsi.

**Prop penting:** `children` (wajib), `title`, `className`, `classNameHeader`, `classNameBody`

```tsx
<Card title="Customer Information">
    <GeneralRowForm label="Name" isRequired>
        <FormInput name="name" />
    </GeneralRowForm>
</Card>
```

### `CardNavTab`

| File                            | Status | Tingkat |
| ------------------------------- | ------ | ------- |
| `component/card/CardNavTab.tsx` | aktif  | A       |

Tab Bootstrap yang sudah berbentuk card. Setiap tab punya isi sendiri.

**Pakai jika:** halaman setting dengan beberapa tab, atau tab di halaman detail.
**Jangan pakai jika:** dibungkus card lain.

**Prop penting:** `tabs` (`objectTab(nama, key, jumlah)`), `tabContents` (`objectTabContent(judul, isi)`, urutan sama dengan `tabs`), `id` (hanya jika ada lebih dari satu `CardNavTab` di halaman)

Catatan: key tab ditulis langsung di JSX dengan format `tab<Nama>`; judul isi yang kosong ditulis `''`. Jangan memberi jarak lewat `classNameTabContent`; jarak diatur dari isi tab.

```tsx
<div className="mb-4">
    <PageTitle title="General Setting" />
</div>
<CardNavTab
    tabs={[objectTab('Reason', 'tabReason'), objectTab('Status', 'tabStatus')]}
    tabContents={[objectTabContent('', <SettingGeneralTabReason />), objectTabContent('', <SettingGeneralTabStatus />)]}
/>
```

### `CardPreview`

| File                             | Status | Tingkat |
| -------------------------------- | ------ | ------- |
| `component/card/CardPreview.tsx` | aktif  | A       |

Card kecil yang bisa diklik, dengan border berwarna brand saat hover.

**Pakai jika:** pilihan berbentuk kartu atau item list yang membuka sesuatu.

**Prop penting:** `isHover`, `actions.click`, `children`

### `CardNotes`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/card/CardNotes.tsx` | aktif  | A       |

Kotak catatan untuk teks panjang, dengan tinggi maksimal 150px dan scroll.

**Pakai jika:** catatan atau deskripsi panjang di tabel atau detail.

**Prop penting:** `value` atau `children`

### `CardCount`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/card/CardCount.tsx` | aktif  | A       |

Card angka ringkasan dengan ikon dan judul.

**Pakai jika:** angka yang dipakai untuk keputusan, mis. jumlah tagihan belum dibayar.
**Jangan pakai jika:** statistik hiasan yang tidak dipakai untuk keputusan (anti-pola, [foundations](../foundations.md#11-anti-pola)).

**Prop penting:** `title` (wajib), `count`, `icon`

### `CardTitle`

| File                           | Status | Tingkat |
| ------------------------------ | ------ | ------- |
| `component/card/CardTitle.tsx` | aktif  | A       |

Judul di dalam card (16px, tebal 500).

**Prop penting:** `title` (wajib), `config` (`isUseDefaultFontSize`, `isUseDefaultMargin`)

### `CardTitleSection`

| File                                  | Status | Tingkat |
| ------------------------------------- | ------ | ------- |
| `component/card/CardTitleSection.tsx` | aktif  | A       |

Judul section yang lebih besar (18px) dengan jarak bawah.

**Prop penting:** `title`

### `CardSliderWrapper`

| File                            | Status | Tingkat |
| ------------------------------- | ------ | ------- |
| `component/card/CardSlider.tsx` | aktif  | A       |

Slider horizontal (Swiper) untuk deretan card. Child yang kosong dilewati.

**Pakai jika:** deretan card yang tidak muat dalam satu baris, mis. galeri.

**Prop penting:** `config`, `otherConfig`, `customRenderNavigation`, `isUseDefaultCard`, `children`

### `CardSliderDefault`

| File                            | Status | Tingkat |
| ------------------------------- | ------ | ------- |
| `component/card/CardSlider.tsx` | lama   | A       |

Slider dengan konfigurasi bawaan. Tidak dipakai di projek mana pun (inventaris 2026-11-29); pakai `CardSliderWrapper`.
