import loadBootstrapHelper from './loadBootstrap.helper'

// Buka/tutup dialog Bootstrap 6 berdasarkan ID (`<dialog class="dialog" id="MD...">`).
export default async function actionModal(
    idName: string,
    hidden: boolean = false,
): Promise<void> {
    const dataModal = document.getElementById(idName)

    if (!(dataModal instanceof HTMLDialogElement)) return

    const { Dialog } = await loadBootstrapHelper()

    if (hidden) {
        await Dialog.getInstance(dataModal)?.hide()
    } else {
        await Dialog.getOrCreateInstance(dataModal).show()
    }
}
