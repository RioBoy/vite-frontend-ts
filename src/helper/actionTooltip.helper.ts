import loadBootstrapHelper from './base/loadBootstrap.helper'

// Tampilkan tooltip secara manual; `hidden` menghapus instance-nya.
export default async function actionTooltip(
    idName: string,
    hidden: boolean = false,
): Promise<void> {
    const element = document.getElementById(idName)

    if (!element) return

    const { Tooltip } = await loadBootstrapHelper()

    if (hidden) {
        Tooltip.getInstance(element)?.dispose()
    } else {
        await Tooltip.getOrCreateInstance(element, {
            trigger: 'manual',
        }).show()
    }
}
