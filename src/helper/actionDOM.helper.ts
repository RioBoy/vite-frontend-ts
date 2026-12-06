export const scrollContentToTop = (selector: string = '') => {
    const element = document.querySelector(selector) as HTMLElement | null
    element?.scrollTo({ top: 0, left: 0 })
}
