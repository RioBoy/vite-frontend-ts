export type ThemeColorType =
    | 'primary'
    | 'secondary'
    | 'success'
    | 'danger'
    | 'warning'
    | 'info'
    | 'blue'

export type ButtonVariantType = 'solid' | 'outline' | 'subtle' | 'text'

export interface PaletteGroupType {
    label: string
    keys: string[]
}

export interface TableRowThemePreviewType {
    title: string
    duration: string
    color: ThemeColorType
    status: string
}
