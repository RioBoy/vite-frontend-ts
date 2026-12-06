import { STYLE_THEME_MODE } from '../env.config'

// Class nama service di <html> (wrapper tema di varian mfe).
export const DATA_SERVICE_NAME_THEME_MODE: string =
    STYLE_THEME_MODE || 'data-bs-theme'
// Atribut dark mode Bootstrap 6 (`light-dark()` di token --gx-*).
export const DATA_THEME_NAME: string = 'data-bs-theme'
