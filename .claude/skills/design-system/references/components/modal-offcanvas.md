<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/components/modal-offcanvas.md. Jangan edit manual. -->

# Modal dan Off-Canvas

Lapisan yang muncul di atas halaman: modal di tengah layar dan off-canvas yang meluncur dari sisi layar. Modal dan off-canvas berlogika (form CRUD, konfirmasi hapus, preview file) ada di [common](common.md).

## Cara Kerja

Modal dan off-canvas dibuka dan ditutup lewat **ID**, bukan state `isOpen`.

1. Daftarkan ID di `config/modal.config.ts` (`MD<Fitur><Nama>`) atau `config/offCanvas.config.ts` (`OC<Fitur><Nama>`).
2. Buka/tutup dengan `actionModal(id, hidden)` atau `actionOffCanvas(id, hidden)`. `hidden = true` berarti menutup.
3. Render komponennya di dalam `CreatePortalLayout` di akhir halaman, sejajar dengan konten utama.

```tsx
const [selected, setSelected] = useState<ExampleResponse>(null)

// newSelected = null berarti tutup modal
const _handleToggleDetail = (newSelected: ExampleResponse) => {
    actionModal(MDExampleDetail, isNull(newSelected))
    setSelected(newSelected)
}

;<CreatePortalLayout>
    <ModalMiddle
        id={MDExampleDetail}
        title="Detail"
        closeAction={() => _handleToggleDetail(null)}>
        <VerticalDataPreview title="Name" content={selected?.name || '-'} />
    </ModalMiddle>
</CreatePortalLayout>
```

**Memilih wadah** (ringkasan; lengkapnya di [patterns](../patterns.md#1-memilih-wadah)):

| Kebutuhan                              | Pakai                                                 |
| -------------------------------------- | ----------------------------------------------------- |
| Detail singkat, notifikasi hasil       | `ModalMiddle`                                         |
| Konfirmasi ya/tidak                    | `ModalConfirm`                                        |
| Hapus item tanpa API (dari state form) | `ModalConfirmRemove`                                  |
| Hapus lewat API                        | `ConfirmRemoveListLogic` ([common](common.md))        |
| Detail lengkap, form sedang/besar      | `OffCanvasGeneral` (lebar `50vw`, `80%`, atau `100%`) |
| Preview gambar / PDF                   | `ModalPreviewImage` / `ModalPreviewPDF`               |

## Modal

### `ModalMiddle`

| File                              | Status | Tingkat |
| --------------------------------- | ------ | ------- |
| `component/modal/ModalMiddle.tsx` | aktif  | A       |

Modal dasar di tengah layar; menjadi dasar semua modal lain.

**Pakai jika:** detail singkat, notifikasi sukses/"sedang diproses" (`isHideClose`), atau isi modal khusus.

**Prop penting:** `id` (wajib), `title`, `width` (default 650), `isCloseAnywhere`, `isHideClose`, `closeAction`

Catatan: tanpa `isCloseAnywhere`, backdrop statis dan modal tidak tertutup dengan Esc. Untuk ukuran besar pakai `classNameModalDialog="modal-lg"` atau `modal-xl`.

### `ModalConfirm`

| File                               | Status | Tingkat |
| ---------------------------------- | ------ | ------- |
| `component/modal/ModalConfirm.tsx` | aktif  | A       |

Modal konfirmasi umum dengan tombol batal dan lanjut.

**Pakai jika:** konfirmasi sebelum submit, generate, atau proses massal.
**Jangan pakai jika:** hapus lewat API (pakai `ConfirmRemoveListLogic`).

**Prop penting:** `id`, `title`, `titleButton`, `isLoading`, `actions.handleSubmit`, `actions.handleCancel`

```tsx
<ModalConfirm
    id={MDExampleConfirmGenerate}
    title="Generate invoice now?"
    titleButton="Generate"
    isLoading={isLoading}
    actions={{
        handleSubmit: _handleGenerate,
        handleCancel: _handleCloseConfirm,
    }}
/>
```

### `ModalConfirmRemove`

| File                                     | Status | Tingkat |
| ---------------------------------------- | ------ | ------- |
| `component/modal/ModalConfirmRemove.tsx` | aktif  | A       |

Konfirmasi hapus tanpa memanggil API.

**Pakai jika:** menghapus item dari state form (mis. baris item di form invoice).
**Jangan pakai jika:** hapus data lewat API (pakai `ConfirmRemoveListLogic`).

**Prop penting:** `handleDelete`, `closeModal` (wajib), `title`, `titleButton`, `isLoading`

### `ModalConfirmMaxThreeMonth`

| File                                            | Status | Tingkat |
| ----------------------------------------------- | ------ | ------- |
| `component/modal/ModalConfirmMaxThreeMonth.tsx` | aktif  | A       |

Peringatan bahwa rentang tanggal filter melebihi batas. Dipakai `AdvanceSearch`.

Catatan: nama komponen menyebut tiga bulan, tetapi teks batas default "Max 6 Month" dan bisa diatur lewat `textMaxRange`.

**Prop penting:** `idModal`, `textMaxRange`, `isUseHandleClose`, `actions.handleClose`

### `ModalPreviewImage`

| File                                    | Status | Tingkat |
| --------------------------------------- | ------ | ------- |
| `component/modal/ModalPreviewImage.tsx` | aktif  | A       |

Modal untuk melihat gambar ukuran penuh, dengan tombol aksi opsional.

**Pakai jika:** preview gambar dari URL yang sudah ada. Untuk file dari storage pakai `PreviewFile*` di [common](common.md).

**Prop penting:** `src` (wajib), `id`, `isWithButton`, `buttonText`, `actions.handleButtonClick`

### `ModalPreviewPDF`

| File                                  | Status | Tingkat |
| ------------------------------------- | ------ | ------- |
| `component/modal/ModalPreviewPDF.tsx` | aktif  | A       |

Modal untuk melihat PDF di dalam halaman.

**Prop penting:** `src` (wajib), `id`, `title`

### `ModalAdvanceFilter`

| File                                     | Status | Tingkat |
| ---------------------------------------- | ------ | ------- |
| `component/modal/ModalAdvanceFilter.tsx` | aktif  | B       |

Isi modal filter lanjutan milik `AdvanceSearch`. Tidak dipakai langsung di halaman.

Catatan: tingkat B karena memakai `SelectTreeOptionBranchOffice` yang membaca store cabang. Akan ikut diganti bersama `AdvanceSearch` setelah port UI Refresh.

## Off-Canvas

### `OffCanvasGeneral`

| File                                       | Status | Tingkat |
| ------------------------------------------ | ------ | ------- |
| `component/offCanvas/OffCanvasGeneral.tsx` | aktif  | A       |

Panel yang meluncur dari sisi layar, dengan footer dan form opsional.

**Pakai jika:** detail lengkap (`80%`), form sedang (`50vw`), atau form besar di konteks list (`100%`). Detail diambil dari API detail.
**Jangan pakai jika:** form kecil 1–4 field (pakai modal).

**Prop penting:** `id` (wajib), `title`, `width`, `className` (`offcanvas-end` untuk dari kanan), `isCloseAnywhere` + `closeAction`, `isUseFooter` + `footerContent`, `isUseFormWrap` + `actions.handleSubmit`

```tsx
<OffCanvasGeneral
    id={OCExampleForm}
    title="Add Example"
    className="offcanvas-end"
    width="50vw"
    isCloseAnywhere
    closeAction={_handleClose}
    isUseFormWrap
    actions={{ handleSubmit: _handleSubmit }}
    isUseFooter
    footerContent={
        <FooterSubmit isLoading={isLoading} handleCancel={_handleClose} />
    }>
    {/* field form */}
</OffCanvasGeneral>
```
