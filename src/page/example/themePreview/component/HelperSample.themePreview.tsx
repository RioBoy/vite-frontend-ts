import { useState } from 'react'
import Card from '@/component/card/Card'
import { MDExampleThemePreview } from '@/config/modal.config'
import { OCExampleThemePreview } from '@/config/offCanvas.config'
import { TooltipExampleThemePreview } from '@/config/tooltip.config'
import actionModal from '@/helper/base/actionModal.helper'
import { notifyError, notifySuccess } from '@/helper/base/notifyGeneral.helper'
import actionOffCanvas from '@/helper/actionOffCanvas.helper'
import actionTooltip from '@/helper/actionTooltip.helper'
import notifyToastHelper from '@/helper/notifyToast.helper'
import DialogDrawerThemePreview from './DialogDrawer.themePreview'

// Uji helper JS Bootstrap 6 (Dialog, Drawer, Menu, Tooltip, Toast) dan notifikasi GX.
const HelperSampleThemePreview = () => {
    const [isTooltipShown, setIsTooltipShown] = useState(false)

    const _handleOpenDialog = () => {
        actionModal(MDExampleThemePreview)
    }

    const _handleOpenDrawer = () => {
        actionOffCanvas(OCExampleThemePreview)
    }

    const _handleToggleTooltip = () => {
        actionTooltip(TooltipExampleThemePreview, isTooltipShown)
        setIsTooltipShown((prev) => !prev)
    }

    const _handleShowToast = () => {
        notifyToastHelper({
            title: 'Toast',
            text: 'Toast Bootstrap 6 dari notifyToastHelper.',
        })
    }

    const _handleNotifySuccess = () => {
        notifySuccess('Data berhasil disimpan.')
    }

    const _handleNotifyError = () => {
        notifyError('Data gagal disimpan.')
    }

    return (
        <Card title="Helper JS Bootstrap 6" className="mb-4">
            <div className="d-flex flex-wrap gap-2">
                <button
                    type="button"
                    className="btn-solid theme-primary"
                    onClick={_handleOpenDialog}>
                    actionModal
                </button>
                <button
                    type="button"
                    className="btn-solid theme-primary"
                    onClick={_handleOpenDrawer}>
                    actionOffCanvas
                </button>
                <div>
                    <button
                        type="button"
                        className="btn-outline theme-secondary"
                        data-bs-toggle="menu"
                        aria-expanded="false">
                        Menu
                    </button>
                    <div className="menu">
                        <button type="button" className="menu-item">
                            Ubah
                        </button>
                        <button type="button" className="menu-item">
                            Hapus
                        </button>
                    </div>
                </div>
                <button
                    id={TooltipExampleThemePreview}
                    type="button"
                    className="btn-outline theme-secondary"
                    data-bs-title="Tooltip Bootstrap 6"
                    onClick={_handleToggleTooltip}>
                    actionTooltip
                </button>
                <button
                    type="button"
                    className="btn-outline theme-secondary"
                    onClick={_handleShowToast}>
                    notifyToastHelper
                </button>
                <button
                    type="button"
                    className="btn-subtle theme-success"
                    onClick={_handleNotifySuccess}>
                    notifySuccess
                </button>
                <button
                    type="button"
                    className="btn-subtle theme-danger"
                    onClick={_handleNotifyError}>
                    notifyError
                </button>
            </div>

            <DialogDrawerThemePreview />
        </Card>
    )
}

export default HelperSampleThemePreview
