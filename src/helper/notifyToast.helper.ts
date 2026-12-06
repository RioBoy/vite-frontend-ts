import joinClassNameHelper from './base/joinClassName.helper'
import loadBootstrapHelper from './base/loadBootstrap.helper'

interface ToastConfig {
    title?: string
    text?: string
    position?:
        | 'top-left'
        | 'top-right'
        | 'bottom-left'
        | 'bottom-right'
        | 'top-center'
        | 'bottom-center'
    stack?: boolean
    classNameHeader?: string
    className?: string
    timeout?: number
}

const toastDefaultConfig: Required<ToastConfig> = {
    title: '',
    text: '',
    position: 'top-right',
    stack: true,
    classNameHeader: '',
    className: '',
    timeout: 3000,
}

const notifyToastHelper = async (
    configParams: ToastConfig = toastDefaultConfig,
): Promise<void> => {
    const { Toast } = await loadBootstrapHelper()

    const config = {
        ...toastDefaultConfig,
        ...configParams,
    }

    const placementClass = {
        'top-left': 'top-0 start-0',
        'top-right': 'top-0 end-0',
        'bottom-left': 'bottom-0 start-0',
        'bottom-right': 'bottom-0 end-0',
        'top-center': 'top-0 start-50 translate-middle-x',
        'bottom-center': 'bottom-0 start-50 translate-middle-x',
    }[config.position]

    let container = document.getElementById('toast-container')

    // Create toast container
    if (!container) {
        container = document.createElement('div')
        container.id = 'toast-container'
        container.className = joinClassNameHelper(
            'toast-container position-fixed p-2',
            placementClass,
        )
        document.body.appendChild(container)
    }

    // If not stacking, clear old toasts
    if (!config.stack) {
        container.innerHTML = ''
    }

    // Create toast element
    const toast = document.createElement('div')
    // Bootstrap 6: .toast berupa flex kolom; jangan pakai align-items-center
    // (header akan menyusut ke tengah).
    toast.className = joinClassNameHelper(
        'toast border-gray-100',
        config.className,
    )
    toast.role = 'alert'
    toast.ariaLive = 'assertive'
    toast.ariaAtomic = 'true'

    if (config.title) {
        toast.innerHTML = `
      <div class="toast-header border-bottom border-gray-400 ${config.classNameHeader}">
        <span class="text-neutral-100">${config.title}</span>
        <button type="button" class="btn-close ms-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
      <div class="d-flex">
        <div class="toast-body">${config.text}</div>
      </div>
    `
    } else {
        toast.innerHTML = `
      <div class="d-flex">
        <div class="toast-body">${config.text}</div>
        <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `
    }

    // Add toast to container
    container.appendChild(toast)

    // Initialize bootstrap toast
    const bsToast = Toast.getOrCreateInstance(toast, {
        delay: config.timeout,
    })
    bsToast.show()

    // Cleanup when toast is hidden
    toast.addEventListener('hidden.bs.toast', () => {
        bsToast.dispose()
        toast.remove()
    })
}

export default notifyToastHelper
