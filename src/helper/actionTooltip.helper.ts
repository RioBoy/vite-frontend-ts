import loadBootstrapHelper from './base/loadBootstrap.helper'

export default async function actionTooltip(
    idName: string,
    hidden: boolean = false,
) {
    const element = document.getElementById(idName)

    if (!element) return

    const { Tooltip } = await loadBootstrapHelper()

    if (hidden) {
        const bsTooltip = Tooltip.getInstance(element)
        bsTooltip && bsTooltip.dispose()
    } else {
        const bootstrapTooltip = new Tooltip(element, { trigger: 'manual' })
        bootstrapTooltip.show()
    }
}
