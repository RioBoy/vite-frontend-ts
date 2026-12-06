import loadBootstrapHelper from './base/loadBootstrap.helper'

export default async function actionDropdown(
    id: string = '',
    hidden: boolean = false,
): Promise<void> {
    const elm = document.getElementById(id)
    if (!elm) return

    const { Dropdown } = await loadBootstrapHelper()
    elm.setAttribute('data-bs-auto-close', 'false')

    if (hidden) {
        const bsDropdown = Dropdown.getInstance(elm)
        bsDropdown?.hide()
    } else {
        const { Dropdown } = await loadBootstrapHelper()
        const bootstrapModal = new Dropdown(elm)

        bootstrapModal.show()
        elm.removeAttribute('data-bs-auto-close')

        setTimeout(() => {
            new Dropdown(elm)
        }, 10)
    }
}
