<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/components/common.md. Jangan edit manual. -->

# Common

Komponen bersama yang punya logika: modal dan off-canvas form CRUD, konfirmasi hapus lewat API, tabel, tampilan detail berulang, tombol aksi baris, preview dan upload file, badge status, chart, peta, dan modal autentikasi.

Komponen di sini menerima fungsi API lewat props (`configHandle`), sehingga tetap bisa dirender di katalog dengan fungsi contoh, kecuali yang ditandai tingkat B.

## Tabel

### `TableThemeLogic`

| File                                | Status | Tingkat |
| ----------------------------------- | ------ | ------- |
| `common/table/TableTheme.logic.tsx` | aktif  | A       |

Tabel standar dengan header, baris loading, dan baris "Not Available" otomatis saat data kosong.

**Pakai jika:** list halaman penuh dengan kolom sederhana, list di tab setting.
**Jangan pakai jika:** banyak field per baris atau butuh header sticky (pakai `TableRowThemeLogic`).

**Prop penting:** `ths` (wajib; `content: null` melewati kolom), `tds` (untuk cek kosong), `children` (baris `<tr>`), `isLoading`, `isNoWrap`, `isHover`

Catatan: `selectedId` dibandingkan dengan **index baris**, bukan id data.

```tsx
<TableThemeLogic
    ths={['Name', 'Created', { content: '', className: 'text-end' }]}
    tds={__list}
    isLoading={__isLoading}>
    {__list.map((vm) => (
        <tr key={vm.id}>
            <td>{vm.name || '-'}</td>
            <td>
                <AvatarInTable
                    {...objectAvatarTitle(vm.createdBy)}
                    subTitle={vm.createdAt || ''}
                    isSmall
                />
            </td>
            <td>
                <div className="table-col-action">...</div>
            </td>
        </tr>
    ))}
</TableThemeLogic>
```

### `TableRowThemeLogic`

| File                                   | Status | Tingkat |
| -------------------------------------- | ------ | ------- |
| `common/table/TableRowTheme.logic.tsx` | aktif  | A       |

Tabel berbasis `div` dengan header sticky dan baris yang lebih fleksibel.

**Pakai jika:** banyak field per baris, kolom sempit, tabel item di form, atau tabel di off-canvas ringkasan.

**Prop penting:** `ths`, `children`, `isLoading`, `classNameTableRowHead`, `classNameTableRowBody`

## Tampilan Detail Berulang

### `HorizontalLoopDataLogic`

| File                                       | Status | Tingkat |
| ------------------------------------------ | ------ | ------- |
| `common/list/HorizontalLoopData.logic.tsx` | aktif  | A       |

Grid label–nilai dari daftar objek. Cara paling umum menampilkan detail di off-canvas atau card detail.

**Pakai jika:** detail data dengan banyak field.

**Prop penting:** `list` (dibuat dengan `objectListDetail(judul, isi)`), `config` (`titleColumn`, `contentColumn`), `isLastMarginBottom`

```tsx
<HorizontalLoopDataLogic
    list={[
        objectListDetail('Name', __detail.name || '-'),
        objectListDetail(
            'Status',
            <BadgeActiveOrInactive value={__detail.isActive} />,
        ),
    ]}
/>
```

### `VerticalLoopDataLogic`

| File                                     | Status | Tingkat |
| ---------------------------------------- | ------ | ------- |
| `common/list/VerticalLoopData.logic.tsx` | aktif  | A       |

Versi vertikal: label di atas nilai, untuk area sempit.

**Prop penting:** `list`, `config`

## Form CRUD

Pola halaman master data: list + modal add/edit + hapus. State modal dikelola `useCRUDModalRequestHook`, data terpilih untuk hapus dikelola `useChooseDataHook`. Setelah sukses, list diperbarui di tempat (`__actionAdd`, `__actionUpdate`, `__actionRemove`), bukan dimuat ulang.

### `ModalWithActionFormCRUDLogic`

| File                                            | Status | Tingkat |
| ----------------------------------------------- | ------ | ------- |
| `common/misc/ModalWithActionFormCRUD.logic.tsx` | aktif  | A       |

Modal form tambah/ubah lengkap: judul "Add/Update …", form, tombol Cancel dan Submit, pemanggilan API, dan toast otomatis.

**Pakai jika:** tambah/ubah data kecil (1–4 field), mis. data referensi di setting.
**Jangan pakai jika:** form sedang atau besar (pakai `OffCanvasWithActionFormCRUDLogic` atau halaman terpisah).

**Prop penting:** `id`, `title`, `formRequest`, `isEdit` + `detail`, `externalForm` (+ `isUseDefaultInput={false}`), `actions` (`change`, `toggleModal` wajib), `configHandle` (`urlAPIAdd`, `urlAPIUpdate`, `callBack`)

Catatan: tanpa `externalForm`, modal berisi satu input `name`.

```tsx
<ModalWithActionFormCRUDLogic
    id={MDExampleForm}
    title="Example"
    formRequest={__formRequest}
    detail={__detailData}
    isEdit={__isEdit}
    actions={{
        change: nestedForm._handleChange,
        toggleModal: __actionCloseModal,
    }}
    configHandle={{
        urlAPIAdd: () => apiExample.add(__formRequest),
        urlAPIUpdate: () => apiExample.update(__selectedId, __formRequest),
        callBack: (result) =>
            __isEdit ? __actionUpdate(result) : __actionAdd(result),
    }}
/>
```

### `OffCanvasWithActionFormCRUDLogic`

| File                                                | Status | Tingkat |
| --------------------------------------------------- | ------ | ------- |
| `common/misc/OffCanvasWithActionFormCRUD.logic.tsx` | aktif  | A       |

Alur sama dengan versi modal, di dalam off-canvas dari kanan dengan lebar `50vw`.

**Pakai jika:** form sedang yang membutuhkan list di belakangnya tetap terlihat.

**Prop penting:** sama dengan versi modal, ditambah `width`, `isDisabledBtn`, `classNameBody`

Catatan: judul default `Inactive`; selalu isi `title` sesuai fitur.

### `ConfirmRemoveListLogic`

| File                                      | Status | Tingkat |
| ----------------------------------------- | ------ | ------- |
| `common/misc/ConfirmRemoveList.logic.tsx` | aktif  | A       |

Modal konfirmasi hapus yang memanggil API dan menutup dirinya sendiri.

**Pakai jika:** hapus, void, atau cancel lewat API.
**Catatan:** judul dan pesan memakai default komponen; ganti hanya jika diminta. `callBack` dipanggil hanya jika hapus sukses, dipakai untuk menghapus baris dari list.

**Prop penting:** `id`, `configHandle` (`urlAPI`, `callBack`, `emptySelect`), `title`, `message`, `icon`

```tsx
<ConfirmRemoveListLogic
    id={MDExampleRemove}
    configHandle={{
        urlAPI: () => apiExample.delete(selected.id),
        callBack: () => __actionRemove(selected.id),
        emptySelect: () => actionsRemove.setData(null),
    }}
/>
```

## Tombol Aksi

### `ButtonTooltipWithActionLogic`

| File                                            | Status | Tingkat |
| ----------------------------------------------- | ------ | ------- |
| `common/misc/ButtonTooltipWithAction.logic.tsx` | aktif  | A       |

Tombol bulat berisi ikon dengan tooltip, untuk kolom aksi tabel. Membawa data barisnya ke aksi klik.

**Pakai jika:** aksi baris selain hapus (edit, detail, print). Letakkan di `.table-col-action`, setelah `BtnCircleRemove`.

**Prop penting:** `title` (teks tooltip), `dataManual` (data baris, wajib), `actions` (`click`, `toggleTooltip`, wajib), `children` (ikon), `disabled`

```tsx
<ButtonTooltipWithActionLogic
    title="Edit"
    dataManual={vm}
    actions={{
        click: __actionUpdateModal,
        toggleTooltip: _handleToggleTooltip,
    }}>
    <Edit2 variant="Outline" size="16" />
</ButtonTooltipWithActionLogic>
```

### `ButtonWithActionCopyLogic`

| File                                         | Status | Tingkat |
| -------------------------------------------- | ------ | ------- |
| `common/misc/ButtonWithActionCopy.logic.tsx` | aktif  | A       |

Tombol salin ke clipboard dengan umpan balik, sebagai ikon atau teks.

**Pakai jika:** ID, kode, atau tautan yang sering disalin.

**Prop penting:** `data`, `copyType` (daftarkan tipe baru di `config/copyClipboard.config.ts`), `isIcon`, `isSmall`, `isUseAPI` + `configHandle`

## Badge

### `BadgeStatus`

| File                          | Status | Tingkat |
| ----------------------------- | ------ | ------- |
| `common/misc/BadgeStatus.tsx` | aktif  | A       |

Badge status dengan warna yang ditentukan frontend lewat daftar gaya per id status.

**Pakai jika:** warna status tetap dan diketahui frontend.
**Jangan pakai jika:** warna dikirim API (pakai `BadgeStatusGeneral` di [general](general.md)).

**Prop penting:** `data`, `keyName`, `listStyle` (dibuat dengan `objectStatusStyle`), `isTable`, `isRounded`

## Preview dan Upload File

**Memilih komponen file:**

| Kebutuhan                                          | Pakai                                   |
| -------------------------------------------------- | --------------------------------------- |
| File dari storage service di sel tabel atau detail | `PreviewFile`                           |
| Preview satu file (gambar/PDF) dari URL            | `PreviewFileModalLogic`                 |
| Galeri beberapa file                               | `PreviewFileModalMultiLogic`            |
| Daftar file yang dibuka lewat tombol               | `PreviewFileModalWithActionButtonLogic` |
| Banyak lampiran dengan input per file              | `FormUploadFileWithActionPreviewLogic`  |
| Satu file sederhana                                | `FormUploadFile` ([form](form.md))      |

### `PreviewFile`

| File                          | Status | Tingkat |
| ----------------------------- | ------ | ------- |
| `common/misc/PreviewFile.tsx` | aktif  | B       |

Mengambil file dari storage service, lalu menampilkan thumbnail (gambar) atau tombol preview/download.

**Catatan:** tingkat B karena memanggil storage service.

**Prop penting:** `url`, `buttonText`, `downloadFileName`, `isShowOriginalFile`, `classNameThumbnail`

### `ModalPreviewFile`

| File                               | Status | Tingkat |
| ---------------------------------- | ------ | ------- |
| `common/misc/ModalPreviewFile.tsx` | aktif  | A       |

Modal preview gambar atau PDF dengan tombol download dan "original file". Dipakai `PreviewFile`.

**Prop penting:** `url`, `isImage`, `isPDF`, `isShowOriginalFile`, `actions` (`handleClose`, `handleDownload`, `handlePreviewOriginalFile`)

### `PreviewFileModalLogic`

| File                                     | Status | Tingkat |
| ---------------------------------------- | ------ | ------- |
| `common/misc/PreviewFileModal.logic.tsx` | aktif  | A       |

Preview satu file dengan zoom (`rc-image`); PDF ditampilkan dalam iframe. Bisa diberi tombol hapus.

**Prop penting:** `dataUrl` (wajib), `dataBy`, `dataFile`, `isShowBtnRemove`, `actions.remove`

### `PreviewFileModalMultiLogic`

| File                                          | Status | Tingkat |
| --------------------------------------------- | ------ | ------- |
| `common/misc/PreviewFileModalMulti.logic.tsx` | aktif  | A       |

Galeri beberapa file dengan deskripsi per file.

**Prop penting:** `dataFiles` (wajib), `dataBy`, `contentDesc(data, index)`, `externalContent(data, index)`

### `PreviewFileModalWithActionButtonLogic`

| File                                                     | Status | Tingkat |
| -------------------------------------------------------- | ------ | ------- |
| `common/misc/PreviewFileModalWithActionButton.logic.tsx` | aktif  | A       |

Tombol yang membuka daftar file untuk di-preview.

**Prop penting:** `dataFiles`, `dataBy`, `dataTypeBy`, `isShowFile`, `actions.toggleModal`

### `FormUploadFileWithActionPreviewLogic`

| File                                                    | Status | Tingkat |
| ------------------------------------------------------- | ------ | ------- |
| `common/misc/FormUploadFileWithActionPreview.logic.tsx` | aktif  | A       |

Upload banyak file dengan preview, ditambah input teks, deskripsi, atau pilihan per file. State dari `useUploadFileFormRequestHook`. Input per file membaca form context, jadi komponen ini **wajib** berada di dalam `WrapFormContext`.

**Pakai jika:** lampiran dokumen yang masing-masing butuh keterangan.

**Prop penting:** `formRequest`, `dataFiles`, `formName`, `isUseInputText`, `isUseInputDesc`, `isUseSelectOption` + `selectOptions`

## Validasi Form

### `FieldErrorMessage`

| File                        | Status | Tingkat |
| --------------------------- | ------ | ------- |
| `common/misc/FormError.tsx` | aktif  | A       |

Pesan error di bawah input.

### `FieldValidMessage`

| File                        | Status | Tingkat |
| --------------------------- | ------ | ------- |
| `common/misc/FormValid.tsx` | aktif  | A       |

Pesan valid (sukses) di bawah input.

## Chart

Chart memakai Chart.js. Pakai hanya untuk angka yang dipakai untuk keputusan, bukan hiasan.

**Prop bersama:** `chartData`, `options`, `heightChart`, `widthChart`, `className`

### `CustomLineChart`

| File                              | Status | Tingkat |
| --------------------------------- | ------ | ------- |
| `common/misc/CustomLineChart.tsx` | aktif  | A       |

Grafik garis untuk tren dari waktu ke waktu.

**Prop tambahan:** `scrollRef`, `widthXLabel`

### `CustomVerticalBarChart`

| File                                     | Status | Tingkat |
| ---------------------------------------- | ------ | ------- |
| `common/misc/CustomVerticalBarChart.tsx` | aktif  | A       |

Grafik batang vertikal untuk membandingkan kategori.

**Prop tambahan:** `scrollRef`, `widthXLabel`, `plugins`

### `App`

| File                                     | Status | Tingkat |
| ---------------------------------------- | ------ | ------- |
| `common/misc/CustomVerticalBarChart.tsx` | lama   | A       |

Sisa kode demo yang masih di-export dari file chart batang. Jangan dipakai; kandidat dihapus di boilerplate.

### `CustomPieChart`

| File                             | Status | Tingkat |
| -------------------------------- | ------ | ------- |
| `common/misc/CustomPieChart.tsx` | aktif  | A       |

Grafik lingkaran untuk proporsi bagian dari keseluruhan. Batasi jumlah bagian supaya tetap terbaca.

## Peta

Peta butuh layanan luar (tile peta, API key), jadi semuanya tingkat B.

### `OpenStreetMapLogic`

| File                                  | Status | Tingkat |
| ------------------------------------- | ------ | ------- |
| `common/misc/OpenStreetMap.logic.tsx` | aktif  | B       |

Peta OpenStreetMap (Leaflet) dengan marker, pencarian tempat, layar penuh, dan pemilihan koordinat dengan klik.

**Catatan:** tidak dipakai di projek mana pun (inventaris 2026-11-29); dipertahankan karena kemungkinan masih dibutuhkan. Tidak butuh API key, berbeda dengan Google Maps.

**Prop penting:** `lat`, `lng`, `inputLocation(lat, lng, address)`, `withSearchPlace`, `withTargetMarker`, `isDisableClickMap`, `children` (layer tambahan)

### `CoverageMapLayerLogic`

| File                                     | Status | Tingkat |
| ---------------------------------------- | ------ | ------- |
| `common/misc/CoverageMapLayer.logic.tsx` | aktif  | B       |

Layer peta coverage jaringan: marker FDB berwarna sesuai port tersedia, tiang, dan radius. Dirender sebagai `children` dari `OpenStreetMapLogic`.

**Catatan:** tidak dipakai di projek mana pun (inventaris 2026-11-29); dipertahankan karena kemungkinan masih dibutuhkan.

### `GoogleMapLogic`

| File                              | Status | Tingkat |
| --------------------------------- | ------ | ------- |
| `common/misc/GoogleMap.logic.tsx` | aktif  | B       |

Peta Google dengan marker, pencarian tempat, dan input koordinat target.

**Catatan:** butuh API key Google. Tinggi peta diatur lewat class.

**Prop penting:** `lat`, `lng`, `inputLocation(lat, lng, address)` (wajib), `withSearchPlace`, `withTargetMarker`, `isDisableClickMap`, `isClearMarker`

## Setting

### `CardSettingDataList`

| File                                  | Status | Tingkat |
| ------------------------------------- | ------ | ------- |
| `common/misc/CardSettingDataList.tsx` | aktif  | A       |

Item list berbentuk card di halaman setting, dengan tombol edit, hapus, dan assign kategori.

**Prop penting:** `item`, `isEdit`, `isRemove`, `titleAssign`, `actions` (`remove`, `toggleAddOrEdit`, `toggleAssignCategory`)

### `SelectOptionMultiBranchOffice`

| File                                            | Status | Tingkat |
| ----------------------------------------------- | ------ | ------- |
| `common/misc/SelectOptionMultiBranchOffice.tsx` | lama   | B       |

Pilih banyak cabang dengan "check all". Tidak dipakai di projek mana pun (inventaris 2026-11-29); pakai `SelectTreeOptionBranchOffice` ([data-form](data-form.md)).

## Global (Aplikasi)

Dipakai sekali di layout aplikasi, bukan di halaman fitur.

### `ConfirmAuthExpired`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `common/misc/ConfirmAuthExpired.tsx` | aktif  | A       |

Modal pemberitahuan sesi login sudah berakhir.

### `ModalConfirmLogout`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `common/misc/ModalConfirmLogout.tsx` | aktif  | A       |

Modal konfirmasi keluar; menghapus token dan kembali ke halaman login setelah dikonfirmasi.

### `ButtonNavbarSearchServiceLoc`

| File                                           | Status | Tingkat |
| ---------------------------------------------- | ------ | ------- |
| `common/misc/ButtonNavbarSearchServiceLoc.tsx` | aktif  | A       |

Tombol pencarian di navbar yang membuka modal pencarian lokasi layanan (bawaan template).
