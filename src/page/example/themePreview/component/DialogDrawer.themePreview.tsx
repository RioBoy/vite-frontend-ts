import CreatePortalLayout from '@/component/layout/CreatePortal.layout'
import { MDExampleThemePreview } from '@/config/modal.config'
import { OCExampleThemePreview } from '@/config/offCanvas.config'
import actionModal from '@/helper/base/actionModal.helper'

// Markup Bootstrap 6: <dialog class="dialog"> dan <dialog class="drawer">.
const DialogDrawerThemePreview = () => {
    const _handleCloseDialog = () => {
        actionModal(MDExampleThemePreview, true)
    }

    return (
        <CreatePortalLayout>
            <dialog
                id={MDExampleThemePreview}
                className="dialog"
                aria-labelledby={MDExampleThemePreview + 'Title'}>
                <div className="dialog-header">
                    <h5
                        id={MDExampleThemePreview + 'Title'}
                        className="dialog-title">
                        Dialog Bootstrap 6
                    </h5>
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="dialog"
                        aria-label="Close"
                    />
                </div>
                <div className="dialog-body">
                    Dibuka dengan{' '}
                    <code>actionModal(MDExampleThemePreview)</code>. Tutup lewat
                    tombol, tombol silang, Escape, atau klik backdrop.
                </div>
                <div className="dialog-footer">
                    <button
                        type="button"
                        className="btn-outline theme-secondary"
                        data-bs-dismiss="dialog">
                        Batal
                    </button>
                    <button
                        type="button"
                        className="btn-solid theme-primary"
                        onClick={_handleCloseDialog}>
                        Simpan
                    </button>
                </div>
            </dialog>

            <dialog
                id={OCExampleThemePreview}
                className="drawer drawer-end"
                aria-labelledby={OCExampleThemePreview + 'Title'}>
                <div className="drawer-header">
                    <h5
                        id={OCExampleThemePreview + 'Title'}
                        className="drawer-title">
                        Drawer Bootstrap 6
                    </h5>
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="drawer"
                        aria-label="Close"
                    />
                </div>
                <div className="drawer-body">
                    Dibuka dengan{' '}
                    <code>actionOffCanvas(OCExampleThemePreview)</code>.
                </div>
            </dialog>
        </CreatePortalLayout>
    )
}

export default DialogDrawerThemePreview
