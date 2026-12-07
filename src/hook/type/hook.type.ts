import { ChangeEvent } from 'react'
import { FormRequest, SetFormRequest } from '@/type/form.type'
import { DatePickerConfig, DatePickerDateValue } from '@/type/datePicker.type'

// Base Data Config
interface BaseDataConfig {
    urlAPI: (search?: Record<string, any>) => Promise<{
        result?: Record<string, any>
        pagination?: Record<string, any>
    }>
    isHideSidebar: boolean
}

// Component Input Config
export interface ContextInput {
    __value: Record<string, any>
    __handleChange?: (name: string, value: any, event: any) => void
}

export interface ChangeEventCallbackInput {
    (name: string, value: any, event?: ChangeEvent<HTMLInputElement>): void
}

// Data Config Detail
export interface DataConfigDetail extends BaseDataConfig {
    isCallAPI: boolean
    triggerBy: string
    isUseOld: boolean
}

export type ConfigDetail = Partial<DataConfigDetail>

// Data Config List
export interface DataConfigInFace extends BaseDataConfig {
    advancedSearch?: Record<string, any>
    parameterByList?: string
    isClearAutoSearch?: boolean
    isAutoSearch?: boolean
    isLoadMore?: boolean
    [key: string]: any
}

export interface PaginationInFace {
    [key: string]: any
}

export interface SearchInFace {
    search: string
    page: number
    [key: string]: any
}

export type ConfigList = Partial<DataConfigInFace>
export type NewSearchList = Partial<SearchInFace>

// Data Config Detail Search Param
export interface DataConfigDetailSearchParam {
    urlAPI?: (id?: string | any) => Promise<any>
    list: Record<string, any>[]
    keyParam?: string
    keyFindBy?: string
    isUsePreviousSelected?: boolean
}

// Data Config Detail Form
export interface DataConfigDetailForm extends BaseDataConfig {
    formRequest: FormRequest
    setFormRequest: SetFormRequest
    isManualSetFormRequest?: boolean
    handleSetFormRequest?: (resData?: object | any) => void
}

export type ConfigDetailForm = Partial<DataConfigDetailForm>

// Location State Hook
export interface LocationState {
    [key: string]: any
    dataSearch?: Record<string, any>
    dataCount?: Record<string, any>
}

// Upload File Hook
export interface UploadFileFormRequest {
    formRequest: FormRequest
    setFormRequest: SetFormRequest
    keyFormRequest?: string
    externalFormRequest?: object
    withMimeType?: boolean
    isLoadData?: boolean
    withDeleted?: boolean
    isMulti?: boolean
}

// Search Form Request
export type SearchFormRequestHook<T> = {
    search: FormRequest
    setSearch: SetFormRequest
    actionGetData?: (search?: object) => void
    keyName?: string
    isAutoSearch?: boolean
    isSearchAfterClear?: boolean
    initialData?: T[]
    advancedSearch?: object
    mapSelectedItem?: (item: T) => void
}

// Branch Office
type BaseBranchOfficeType = Partial<{
    id: number
    name: string
    value: number
    label: string
}>

export type SelectedBranchOffice = Pick<BaseBranchOfficeType, 'value' | 'label'>

export type SelectedAllBranchOffice = Pick<
    BaseBranchOfficeType,
    'id' | 'name'
>[]

// Choose Data
export type UseChooseData<T> = {
    defaultData?: T | null
    actions: {
        nextStep: (passData?: T | null) => void
    }
}

// CRUD Modal Request
export type UseCRUDModalRequestOptions<TDetail, TForm> = {
    modalCRUDId?: string
    emptyParam: TForm | null
    mapDetailToFormRequest?: (data: TDetail | null) => TForm
}

// Dual Mode
export type DualModeHook = {
    page: string
    feature?: string
    initialMode: string
    allowedMode?: [string, string]
    isAutoSetMode?: boolean
}

export type SettingMode = {
    page?: string
    feature?: string
    mode: string
}

// Date Picker (Bootstrap 6 Datepicker)
export interface UseDatePickerHook {
    // id elemen input tempat kalender dipasang
    id: string
    // nilai form, teks sesuai `format`
    value?: string
    format?: string
    config?: DatePickerConfig
    // batas tambahan (dipakai date range: To tidak boleh sebelum From)
    minDate?: DatePickerDateValue
    maxDate?: DatePickerDateValue
    // nilai baru membuat ulang kalender
    index?: number | string
    // kosongkan saat <dialog> pembungkus ditutup
    isResetValue?: boolean
    // buat ulang kalender saat batas / tanggal nonaktif berubah
    isApplyNewConfig?: boolean
    // kosongkan nilai setiap kali kalender dibuat ulang karena config berubah
    isManualClearDate?: boolean
    onChange?: (value: string, event?: Event) => void
}
