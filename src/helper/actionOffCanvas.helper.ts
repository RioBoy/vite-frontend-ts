import loadBootstrapHelper from './base/loadBootstrap.helper'

// Buka/tutup drawer Bootstrap 6 berdasarkan ID (`<dialog class="drawer" id="OC...">`).
export default async function actionOffCanvas(
    idCanvas: string,
    hidden: boolean = false,
): Promise<void> {
    const dataCanvas = document.getElementById(idCanvas)

    if (!(dataCanvas instanceof HTMLDialogElement)) return

    const { Drawer } = await loadBootstrapHelper()

    if (hidden) {
        await Drawer.getInstance(dataCanvas)?.hide()
    } else {
        await Drawer.getOrCreateInstance(dataCanvas).show()
    }
}
