import { STYLE_THEME_MODE } from '../env.config'

export const DATA_SERVICE_NAME_THEME_MODE: string =
    STYLE_THEME_MODE || 'data-bs-theme'
export const DATA_THEME_NAME: string = STYLE_THEME_MODE
    ? `data-bs-theme-${STYLE_THEME_MODE}`
    : 'data-bs-theme'
