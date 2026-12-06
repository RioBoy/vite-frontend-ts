import { isEmpty } from 'lodash'
import { themeMode } from './base/actionThemeMode.helper'

interface ResData {
    status?: {
        code: number
    }
    result?: any
}

export const isSuccess = (resData: ResData): boolean =>
    resData && resData?.status && resData?.status?.code === 200 ? true : false

export const isResDataEmpty = (resData: ResData): boolean =>
    isEmpty(resData) && isEmpty(resData.result)

export const isFirstOfList = (index: number): boolean => index === 0

interface ClickEvent {
    target: EventTarget
}

// Klik baris → detail, kecuali klik di dalam link atau tombol (termasuk ikon di dalamnya)
export const isClickToDetail = (e: ClickEvent): boolean =>
    !(e.target as Element).closest('a, button')

export const isShowPagination = (
    isLoading: boolean = false,
    list: any[] = [],
    pagination: object | any = {},
) => !isLoading && (!isEmpty(list) || +pagination?.count === 0)

export const isShowLoadMore = (
    list: any[] = [],
    pagination: object | any = {},
) => !isEmpty(list) && +pagination?.count > 0 && +pagination?.totalPage > 1

export const checkThemeMode = (): 'light' | 'dark' =>
    themeMode() === 'dark' ? 'light' : 'dark'

export const isDarkMode = (): boolean => themeMode() === 'dark'

export const checkBooleanFormRequest = (
    dataFormRequest: string | number | boolean,
): boolean => {
    return +dataFormRequest === 1 ? true : false
}

export const checkBooleanToStringFormRequest = (
    dataFormRequest: string | number | boolean,
): string => {
    return dataFormRequest ? '1' : '0'
}
