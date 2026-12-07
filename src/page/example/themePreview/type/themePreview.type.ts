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

export interface OptionThemePreviewType {
    value: string
    label: string
}

export interface TreeOptionThemePreviewType extends OptionThemePreviewType {
    subs: { id: string; name: string }[]
}

export interface DateRangeThemePreviewType {
    fromDate: string
    toDate: string
}

export interface VendorFormThemePreviewType {
    single: OptionThemePreviewType | null
    multi: OptionThemePreviewType[]
    tree: string[]
    phone: string
    date: string
    dateRange: DateRangeThemePreviewType
    time: string
    editor: string
}

export interface GxFormThemePreviewType {
    isChecked: boolean
    isCheckedCircle: boolean
    radio: string
}
