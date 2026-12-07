import {
    ButtonVariantType,
    GxFormThemePreviewType,
    OptionThemePreviewType,
    PaletteGroupType,
    TableRowThemePreviewType,
    ThemeColorType,
    TreeOptionThemePreviewType,
    VendorFormThemePreviewType,
} from '../type/themePreview.type'

// Harus sama dengan key $gx-palette di asset/theme/base/_variable.scss
export const paletteGroupParam: PaletteGroupType[] = [
    { label: 'Brand', keys: ['primary-brand', 'secondary-brand'] },
    {
        label: 'Neutral',
        keys: [100, 200, 300, 400, 500, 600, 700].map((v) => `neutral-${v}`),
    },
    {
        label: 'Gray',
        keys: [100, 200, 300, 400, 500, 600, 700, 800, 900].map(
            (v) => `gray-${v}`,
        ),
    },
    {
        label: 'Tint',
        keys: [100, 200, 300, 400, 500, 600].map((v) => `tint-${v}`),
    },
    {
        label: 'Blue',
        keys: [100, 200, 300, 400, 500, 600].map((v) => `blue-${v}`),
    },
    {
        label: 'Status',
        keys: ['success', 'danger', 'warning', 'info'].flatMap((name) =>
            [100, 200, 300].map((v) => `${name}-${v}`),
        ),
    },
    {
        label: 'Mode',
        keys: [
            'white-mood-theme',
            'base-border-mood-theme',
            'white-100',
            'black-100',
        ],
    },
]

export const themeColorParam: ThemeColorType[] = [
    'primary',
    'secondary',
    'success',
    'danger',
    'warning',
    'info',
    'blue',
]

export const buttonVariantParam: ButtonVariantType[] = [
    'solid',
    'outline',
    'subtle',
    'text',
]

export const semanticStatusParam: string[] = [
    'green',
    'blue',
    'yellow',
    'red',
    'purple',
    'pink',
    'orange',
]

export const tableRowParam: TableRowThemePreviewType[] = [
    {
        title: 'Instalasi pelanggan baru',
        duration: '1:23:35',
        color: 'success',
        status: 'Selesai',
    },
    {
        title: 'Perpanjangan layanan',
        duration: '0:45:10',
        color: 'warning',
        status: 'Diproses',
    },
    {
        title: 'Pembatalan order',
        duration: '0:12:02',
        color: 'danger',
        status: 'Gagal',
    },
]

export const selectOptionParam: OptionThemePreviewType[] = [
    { value: 'denpasar', label: 'Denpasar' },
    { value: 'badung', label: 'Badung' },
    { value: 'gianyar', label: 'Gianyar' },
    { value: 'tabanan', label: 'Tabanan' },
]

export const treeOptionParam: TreeOptionThemePreviewType[] = [
    {
        value: 'bali',
        label: 'Bali',
        subs: [
            { id: 'denpasar', name: 'Denpasar' },
            { id: 'badung', name: 'Badung' },
        ],
    },
    {
        value: 'jawa-timur',
        label: 'Jawa Timur',
        subs: [
            { id: 'surabaya', name: 'Surabaya' },
            { id: 'malang', name: 'Malang' },
        ],
    },
]

export const vendorFormParam: VendorFormThemePreviewType = {
    single: null,
    multi: [selectOptionParam[0], selectOptionParam[1]],
    tree: ['denpasar'],
    phone: '',
    date: '',
    dateRange: { fromDate: '', toDate: '' },
    time: '',
    editor: '',
}

export const gxFormParam: GxFormThemePreviewType = {
    isChecked: true,
    isCheckedCircle: false,
    radio: 'standalone',
}
