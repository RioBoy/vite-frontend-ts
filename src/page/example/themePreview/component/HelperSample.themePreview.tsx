import { useState } from 'react'
import { Link } from 'react-router'
import Card from '@/component/card/Card'
import { BtnBase } from '@/component/general/Button'
import { TooltipExampleThemePreview } from '@/config/tooltip.config'
import { notifyError, notifySuccess } from '@/helper/base/notifyGeneral.helper'
import actionTooltip from '@/helper/actionTooltip.helper'
import notifyToastHelper from '@/helper/notifyToast.helper'

// Uji helper JS Bootstrap 6 (Menu, Tooltip, Toast) dan notifikasi GX.
// Dialog dan drawer (actionModal, actionOffCanvas) ada di kartu Komponen GX.
const HelperSampleThemePreview = () => {
    const [isTooltipShown, setIsTooltipShown] = useState(false)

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
                <div>
                    <BtnBase
                        type="button"
                        className="btn-outline theme-secondary"
                        data-bs-toggle="menu"
                        aria-expanded="false">
                        Menu
                    </BtnBase>
                    <div className="menu">
                        <div className="menu-header">Menu header</div>
                        <Link className="menu-item" to="#" role="button">
                            Ubah
                        </Link>
                        <Link className="menu-item" to="#" role="button">
                            Hapus
                        </Link>
                    </div>
                </div>
                <BtnBase
                    id={TooltipExampleThemePreview}
                    type="button"
                    className="btn-outline theme-secondary"
                    data-bs-title="Tooltip Bootstrap 6"
                    handle={_handleToggleTooltip}>
                    actionTooltip
                </BtnBase>
                <BtnBase
                    type="button"
                    className="btn-outline theme-secondary"
                    handle={_handleShowToast}>
                    notifyToastHelper
                </BtnBase>
                <BtnBase
                    type="button"
                    className="btn-subtle theme-success"
                    handle={_handleNotifySuccess}>
                    notifySuccess
                </BtnBase>
                <BtnBase
                    type="button"
                    className="btn-subtle theme-danger"
                    handle={_handleNotifyError}>
                    notifyError
                </BtnBase>
            </div>
        </Card>
    )
}

export default HelperSampleThemePreview
