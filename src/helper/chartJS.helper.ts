import { Plugin } from 'chart.js'

export const cursorPointerPlugin: Plugin<'bar'> = {
    id: 'cursorPointer',
    afterEvent: (chart, args) => {
        const { event } = args
        const canvas = chart.canvas
        const activeElements = chart.getElementsAtEventForMode(
            event.native,
            'nearest',
            { intersect: true },
            false,
        )

        canvas.style.cursor = activeElements.length > 0 ? 'pointer' : 'default'
    },
}
