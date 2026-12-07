import { BtnInfo, BtnPrimary } from '@/component/general/Button'
import CreatePortalLayout from '@/component/layout/CreatePortal.layout'
import ModalConfirm from '@/component/modal/ModalConfirm'
import ModalMiddle from '@/component/modal/ModalMiddle'
import OffCanvasGeneral from '@/component/offCanvas/OffCanvasGeneral'
import {
    MDExampleThemePreviewConfirm,
    MDExampleThemePreviewMiddle,
} from '@/config/modal.config'
import { OCExampleThemePreviewGeneral } from '@/config/offCanvas.config'
import actionModal from '@/helper/base/actionModal.helper'
import actionOffCanvas from '@/helper/actionOffCanvas.helper'

// ModalMiddle, ModalConfirm, dan OffCanvasGeneral (component/) di Bootstrap 6.
const GxDialogThemePreview = () => {
    const _handleCloseMiddle = () => {
        actionModal(MDExampleThemePreviewMiddle, true)
    }

    const _handleCloseConfirm = () => {
        actionModal(MDExampleThemePreviewConfirm, true)
    }

    const _handleCloseDrawer = () => {
        actionOffCanvas(OCExampleThemePreviewGeneral, true)
    }

    return (
        <CreatePortalLayout>
            <ModalMiddle
                id={MDExampleThemePreviewMiddle}
                title="ModalMiddle"
                titleSecond="Dialog form standar GX (lebar dari prop width)"
                width={650}
                closeAction={_handleCloseMiddle}
                footerContent={
                    <>
                        <BtnInfo isOutline handle={_handleCloseMiddle}>
                            Cancel
                        </BtnInfo>
                        <BtnPrimary handle={_handleCloseMiddle}>
                            Submit
                        </BtnPrimary>
                    </>
                }>
                <p className="mb-0">
                    Isi dialog. Tutup lewat tombol silang, Cancel, atau Escape
                    (tidak lewat backdrop karena isCloseAnywhere = false).
                </p>
            </ModalMiddle>

            <ModalConfirm
                id={MDExampleThemePreviewConfirm}
                title="Hapus data ini?"
                titleButton="Delete"
                isMDRemove
                actions={{
                    handleSubmit: _handleCloseConfirm,
                    handleCancel: _handleCloseConfirm,
                }}>
                <p className="text-neutral-300 mb-0">
                    Data yang dihapus tidak bisa dikembalikan.
                </p>
            </ModalConfirm>

            <OffCanvasGeneral
                id={OCExampleThemePreviewGeneral}
                title="OffCanvasGeneral"
                className="drawer-end"
                width={480}
                isCloseAnywhere
                closeAction={_handleCloseDrawer}
                isUseFooter
                footerContent={
                    <BtnPrimary handle={_handleCloseDrawer}>Submit</BtnPrimary>
                }>
                <p className="mb-0">
                    Drawer dari kanan, lebar 480px, backdrop bisa diklik.
                </p>
            </OffCanvasGeneral>
        </CreatePortalLayout>
    )
}

export default GxDialogThemePreview
