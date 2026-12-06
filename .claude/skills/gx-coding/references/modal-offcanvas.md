# Modal, Off-Canvas, dan Tooltip

## 1. Modal

Modal memakai Bootstrap 6 Dialog (`<dialog class="dialog">`). Buka/tutup lewat `actionModal(id, hidden)` dengan ID dari config, dan render modal di dalam `CreatePortalLayout`.

-   Lebar diatur lewat prop `width` (angka = px, default `650`), yang mengisi variabel CSS `--dialog-width`. Jangan memakai class ukuran (`modal-lg`, `dialog-lg`); nilainya kalah oleh `width`.
-   Tidak ada prop `zIndex` atau `isCentered`: `<dialog>` selalu di atas halaman (top layer) dan berada di tengah.
-   Event dialog: `shown.bs.dialog` / `hidden.bs.dialog` (bukan `*.bs.modal`).
-   `isCloseAnywhere`: backdrop dan tombol Esc menutup dialog (`data-bs-backdrop` / `data-bs-keyboard`).

### a. ID — `src/config/modal.config.ts`

```ts
// Modal Example Feature
export const MDExampleFeatureDetail: string = 'modalExampleFeatureDetail'
```

### b. Komponen modal

```tsx
import { FC } from 'react'
import ModalMiddle from '@/component/modal/ModalMiddle'
import { MDExampleFeatureDetail } from '@/config/modal.config'
import { ModalExampleDetailProps } from '../type/exampleFeature.type'

const ModalExampleDetail: FC<ModalExampleDetailProps> = ({
    id = MDExampleFeatureDetail,
    title = 'Detail',
    detail = null,
    actions = {
        closeModal: () => {},
    },
}) => (
    <ModalMiddle
        id={id}
        title={title}
        width={800}
        closeAction={actions.closeModal}>
        {detail?.name || '-'}
    </ModalMiddle>
)

export default ModalExampleDetail
```

`ModalMiddle` default-nya tidak bisa ditutup lewat backdrop/Esc. Tambahkan `isCloseAnywhere` jika perlu.

### c. Pemakaian di page

```tsx
const [selected, setSelected] = useState<ExampleFeatureResponse>(null)

// newSelected = null berarti tutup modal
const _handleToggleDetail = (newSelected: ExampleFeatureResponse) => {
    actionModal(MDExampleFeatureDetail, isNull(newSelected))
    setSelected(newSelected)
}

return (
    <>
        {/* ... */}
        <CreatePortalLayout>
            <ModalExampleDetail
                detail={selected}
                actions={{ closeModal: () => _handleToggleDetail(null) }}
            />
        </CreatePortalLayout>
    </>
)
```

### d. Modal form add/edit — `ModalWithActionFormCRUDLogic`

Pola untuk halaman master data (list + modal add/edit + hapus), mis. tab setting:

-   `useCRUDModalRequestHook` mengelola state modal: form request, detail terpilih, `__selectedId`, `__isEdit`, serta buka/tutup modal.
-   `useChooseDataHook` menyimpan data terpilih untuk aksi lain (mis. konfirmasi hapus) lalu menjalankan `nextStep`.

```tsx
const {
    __formRequest,
    __detailData,
    __selectedId,
    __isEdit,
    __setFormRequest,
    __actionAddModal,
    __actionUpdateModal,
    __actionCloseModal,
} = useCRUDModalRequestHook<ExampleFeatureResponse, ExampleFeaturePayload>({
    modalCRUDId: MDExampleFeatureForm,
    emptyParam: exampleFeaturePayload,
    mapDetailToFormRequest: mapExampleFeatureToFormRequest, // detail → form request saat edit
})

const nestedForm = useNestedFormHook(__formRequest, __setFormRequest)

const { __data: selectedRemove, __actions: actionsRemove } =
    useChooseDataHook<ExampleFeatureResponse>({
        actions: {
            nextStep: () => actionModal(MDExampleFeatureRemove, false),
        },
    })

// Tombol: Add → __actionAddModal(), Edit → __actionUpdateModal(vm), Hapus → actionsRemove.chooseData(vm)

<CreatePortalLayout>
    <ModalWithActionFormCRUDLogic
        id={MDExampleFeatureForm}
        title="Example Feature"
        formRequest={__formRequest}
        detail={__detailData}
        isEdit={__isEdit}
        actions={{
            change: nestedForm._handleChange,
            toggleModal: __actionCloseModal,
        }}
        configHandle={{
            urlAPIAdd: () => apiExampleFeature.add(__formRequest),
            urlAPIUpdate: () =>
                apiExampleFeature.update(__selectedId, __formRequest),
            callBack: (result) =>
                __isEdit ? __actionUpdate(result) : __actionAdd(result),
        }}
    />

    <ConfirmRemoveListLogic
        id={MDExampleFeatureRemove}
        configHandle={{
            urlAPI: () => apiExampleFeature.delete(selectedRemove.id),
            callBack: () => __actionRemove(selectedRemove.id),
            emptySelect: () => actionsRemove.setData(null), // modal sudah ditutup oleh komponen
        }}
    />
</CreatePortalLayout>
```

-   `modalCRUDId` default `MDGeneralFormCRUD`. `mapDetailToFormRequest` opsional; tanpa itu form request diisi `emptyParam`.
-   Tombol batal modal memanggil `actions.toggleModal` (`__actionCloseModal`), yang menutup modal dan mereset state hook. `ConfirmRemoveListLogic` juga menutup modalnya sendiri, jadi `emptySelect` cukup mengosongkan data terpilih.
-   Default modal berisi satu input `name`. Untuk form lain, isi `externalForm` dan set `isUseDefaultInput={false}`.

Modal siap pakai lain: `ModalConfirm`, `ModalConfirmRemove`, `ConfirmRemoveListLogic` (hapus + panggil API), `ModalPreviewImage`, `ModalPreviewPDF`, `ModalPreviewFile`.

## 2. Off-Canvas

Sama dengan modal, tetapi:

-   ID di `config/offCanvas.config.ts` (`OC...`)
-   Dibuka dengan `actionOffCanvas(id, hidden)` dari `@/helper/actionOffCanvas.helper`
-   Komponen dasar `OffCanvasGeneral`, dirender sebagai Bootstrap 6 Drawer (`<dialog class="drawer">`)
-   Posisi lewat `className`: `drawer-start` (default) atau `drawer-end`; lebar lewat prop `width` (variabel CSS `--drawer-width`)
-   Event: `shown.bs.drawer` / `hidden.bs.drawer`; tidak ada prop `zIndex`

```tsx
<CreatePortalLayout>
    <OffCanvasGeneral
        id={OCExampleFeatureForm}
        title="Add Example"
        className="drawer-end"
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
</CreatePortalLayout>
```

-   `isCloseAnywhere`: backdrop bisa diklik; `closeAction` juga dipanggil saat off-canvas tertutup (`hidden.bs.drawer`).
-   `isUseFormWrap` + `actions.handleSubmit`: isi off-canvas dibungkus `<form>`, jadi footer bisa memakai tombol `type="submit"`.
-   Form add/edit siap pakai: `OffCanvasWithActionFormCRUDLogic` (prop sama dengan versi modal, default dari kanan, lebar `50vw`, `isCloseAnywhere = true`).

## 3. Tooltip pada Tombol Aksi

```tsx
<div className="table-col-action">
    <ButtonTooltipWithActionLogic
        id={TooltipExampleFeatureEdit + index}
        title="Edit"
        dataManual={vm}
        isManual
        className="btn-neutral-500 text-black-100"
        actions={{
            click: () => _handleToggleEdit(vm),
            toggleTooltip: (passId, passData) =>
                actionTooltip(passId, isNull(passData)),
        }}>
        <Edit2 variant="Outline" size="16" />
    </ButtonTooltipWithActionLogic>
</div>
```

Tombol hapus tidak memakai tooltip + ikon `Trash`; pakai `BtnCircleRemove`, selalu paling kiri di `table-col-action` (lihat [composition.md](composition.md) bagian 2c). Class `table-col-action` didefinisikan di `asset/theme/theme-config.scss`.

ID tooltip didefinisikan di `config/tooltip.config.ts` (default `TooltipGeneral`). `actionTooltip` dari `@/helper/actionTooltip.helper`.
