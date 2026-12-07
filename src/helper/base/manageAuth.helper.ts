import { MDTokenExpired } from '@/config/modal.config'
import { clearLocalStorage } from '@/helper/base/localStorage.helper'
import {
    LS_ACCOUNT,
    LS_FCM_TOKEN,
    LS_TOKEN,
} from '@/config/localStorage.config'
import loadBootstrapHelper from '@/helper/base/loadBootstrap.helper'
import authPath from '@/path/auth.path'
import { LOCAL_DEV_MODE } from '@/config/env.config'

// Build mfe memakai halaman login milik host; login sendiri hanya di dev.
export const manageLoginPath = LOCAL_DEV_MODE ? authPath.login : '/login'

export const manageHandleTokenExpired = async () => {
    const dataModal = document.getElementById(MDTokenExpired)

    if (!(dataModal instanceof HTMLDialogElement) || dataModal.open) return

    const { Dialog } = await loadBootstrapHelper()

    await Dialog.getOrCreateInstance(dataModal).show()
    manageClearTokenAuth()

    setTimeout(() => {
        Dialog.getInstance(dataModal)?.hide()
        window.location.href = manageLoginPath
    }, 2000)
}

export const manageClearTokenAuth = () => {
    localStorage.clear()
    clearLocalStorage(LS_TOKEN)
    clearLocalStorage(LS_ACCOUNT)
    clearLocalStorage(LS_FCM_TOKEN)
}
