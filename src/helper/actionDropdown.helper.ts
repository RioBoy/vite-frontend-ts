import loadBootstrapHelper from './base/loadBootstrap.helper'

// Buka/tutup menu Bootstrap 6 dari elemen toggle-nya (`data-bs-toggle="menu"`).
export default async function actionDropdown(
    id: string = '',
    hidden: boolean = false,
): Promise<void> {
    const elm = document.getElementById(id)

    if (!elm) return

    const { Menu } = await loadBootstrapHelper()

    if (hidden) {
        Menu.getInstance(elm)?.hide()
    } else {
        await Menu.getOrCreateInstance(elm).show()
    }
}
