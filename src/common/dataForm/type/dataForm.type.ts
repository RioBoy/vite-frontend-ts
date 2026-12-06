import { ChangeEvent, InputHTMLAttributes, ReactNode } from 'react'
import {
    SearchComponentProps,
    SelectOptionProps,
    SelectTreeOptionProps,
} from '@/type/form.type'
import { APIDefaultData } from '@/type/resultAPI.type'
import { SearchEmployeeResponse } from '@/type/employee.type'
import { SearchItemResponse } from '@/type/itemWarehouse.type'
import { SearchNetworkSettingResponse } from '@/type/network.type'
import {
    SearchProductResponse,
    SearchProductVariantResponse,
} from '@/type/product.type'
import { SearchServiceLocationResponse } from '@/type/serviceLoc.type'

// Base Search Component With Hook
export interface BaseSearchComponentWithHookProps extends SearchComponentProps {
    nameOfChange?: string
    tokenCancel?: string
    keyName?: string
    icon?: ReactNode
    isUseHook?: boolean
    isEdit?: boolean
    isOnlyChoose?: boolean
    actions?: {
        onChange?: (name: string, value: unknown, detail: object) => void
        [key: string]: any
    }
}

export type DefaultSearchComponent = {
    page: number
    search: string
}

// Search Component -> Employee
export interface SearchEmployeeProps extends BaseSearchComponentWithHookProps {
    dataEmployee?: SearchEmployeeResponse
    isUseDataEmployeeToHandle?: boolean
    employeeIds?: string[]
}

// Search Component -> Item Warehouse
export type DefaultSearchItemWarehouseComponent = DefaultSearchComponent & {
    companyOfficeId?: number
    allStatus?: boolean
}

export interface SearchItemWarehouseProps
    extends BaseSearchComponentWithHookProps {
    companyOfficeId?: number
    dataItem?: SearchItemResponse
    isUseDataItemToHandle?: boolean
    isAllStatus?: boolean
    isDisabledUseForSaleAndQtyEmpty?: boolean
    itemIds?: number[]
}

// Search Component -> Network Setting
export type DefaultSearchComponentNetwork = {
    term: string
}

export interface SearchNetworkSettingProps
    extends BaseSearchComponentWithHookProps {
    dataNetworkSetting?: SearchNetworkSettingResponse
    isUseDataNetworkSettingToHandle?: boolean
    networkSettingIds?: number[]
}

// Search Component -> Product
export type DefaultSearchProduct = DefaultSearchComponent & {
    hasPagination: boolean
    all: boolean
    active: boolean
}

export interface SearchProductProps extends BaseSearchComponentWithHookProps {
    dataProduct?: SearchProductResponse
    isUseDataProductToHandle?: boolean
    isActive?: boolean
    isOnlyGroupInternet?: boolean
    activeKey?: string
    keySelected?: string
    productIds?: string[]
}

// Search Component -> Product Variant
export type DefaultSearchProductVariant = DefaultSearchComponent & {
    all: boolean
    active: boolean
}

export interface SearchProductVariantProps
    extends BaseSearchComponentWithHookProps {
    dataProductVariant?: SearchProductVariantResponse
    isUseDataProductVariantToHandle?: boolean
    isActive?: boolean
    isOnlyGroupInternet?: boolean
    isUsePreviousSelected?: boolean
    isIncludeMarkup?: boolean
    activeKey?: string
    keySelected?: string
    productVariantIds?: string[]
}

// Base Select Option With Hook
export interface BaseSelectOptionWithHookProps extends SelectOptionProps {
    nameOfChange?: string
    isUseHook?: boolean
    actions?: {
        onChange?: (name: string, value: unknown, data?: object | any) => void
        [key: string]: any
    }
}

// Select Option -> Branch Office
export interface SelectOptionBranchOfficeProps
    extends BaseSelectOptionWithHookProps {
    valueKey?: string
    isOnlyChoose?: boolean
    branchIds?: number[]
}

export interface SelectTreeOptionBranchOfficeProps
    extends SelectTreeOptionProps {
    name: string
    value?: unknown
    nameOfChange?: string
    isUseHook?: boolean
    actions?: {
        onChange: (name: string, value: unknown) => void
    }
}

export type SelectedBranchOffice = Partial<
    APIDefaultData & {
        value: unknown
    }
>

// Opsi dropdown SelectOptionBranchOffice (hasil _configList), juga data yang dikirim saat memilih
export type SelectedBranchOfficeOption = {
    value: number
    label: string
}

// Search Component -> Service Location (service customer)
export type DefaultSearchServiceLocation = DefaultSearchComponent & {
    all: boolean
    terminate?: boolean
}

export interface SearchServiceLocationProps
    extends BaseSearchComponentWithHookProps {
    isAutoFocus?: boolean
    isClearWhenBlur?: boolean
    dataServiceLocation?: SearchServiceLocationResponse
    isUseDataServiceLocToHandle?: boolean
    isUseTerminate?: boolean
    isUseCopyPasteEvent?: boolean
    classNameSearch?: string
    classNameLoading?: string
    classNameNotAvailable?: string
    isUseDefaultMarginSearch?: boolean
    isUseDefaultMarginLoading?: boolean
    isUseDefaultMarginNotAvailable?: boolean
    // Isi item dropdown; jika kosong memakai tampilan default (Location ID, customer, Circuit ID)
    renderOption?: (option: SearchServiceLocationResponse) => ReactNode
    actions?: {
        onChange?: (
            name: string,
            value: unknown,
            detail: SearchServiceLocationResponse,
        ) => void
        // Dipanggil saat data dari dataServiceLocation ditemukan di hasil pencarian (mode edit)
        onSetSelected?: (selected: SearchServiceLocationResponse) => void
    }
}

// Select Option -> Color (setting color mapping service business)
export type SelectOptionColorProps = BaseSelectOptionWithHookProps

export type ColorMapping = {
    id: number
    name: string
    backgroundColor: string
    color: string
}

export type ColorGroupMappingResponse = {
    name: string
    colors: ColorMapping[]
}

export type SelectedColor = Pick<ColorMapping, 'backgroundColor' | 'color'> & {
    value: number
    label: string
}

export type GroupOptionColor = {
    label: string
    options: SelectedColor[]
}

// Search Places
export interface SearchPlacesProps
    extends InputHTMLAttributes<HTMLInputElement> {
    id?: string
    name: string
    label?: string | ReactNode
    required?: boolean
    className?: string
    classNameInput?: string
    isUseHook?: boolean
    withGetAddress?: boolean
    actions?: {
        onChange?: (
            name: string,
            value: unknown,
            e?: ChangeEvent<HTMLInputElement>,
        ) => void
        getCoordinate: (
            lat: number,
            lng: number,
            res?: google.maps.GeocoderResult,
        ) => void
    }
    other?: object | any
}
