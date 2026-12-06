import { ReactNode } from 'react'
import moment from 'moment'
import { lowerCase } from 'lodash'

type SortDataBase<T> = {
    data: T[]
    key?: string
    format?: string
    isOrderASC?: boolean
}

interface ObjectListDetail {
    title: string | ReactNode
    content?: string | ReactNode
    isLayoutContentDefault?: boolean
    isLayoutTitleDefault?: boolean
}

export const objectListDetail = (
    title: string | ReactNode,
    content?: string | ReactNode,
    isLayoutContentDefault: boolean = true,
    isLayoutTitleDefault: boolean = true,
): ObjectListDetail => ({
    title,
    content,
    isLayoutContentDefault,
    isLayoutTitleDefault,
})

export const IS_TYPE_FILE_WORD = (type: string = ''): boolean => {
    return (
        type === 'application/msword' ||
        type ===
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
        type === 'doc' ||
        type === 'docx'
    )
}

export const IS_TYPE_FILE_EXCEL = (type: string = ''): boolean => {
    return (
        type === 'application/vnd.ms-excel' ||
        type ===
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
        type === 'text/csv' ||
        type === 'xls' ||
        type === 'xlsx'
    )
}

export const IS_TYPE_FILE_PDF = (type: string = ''): boolean => {
    return type === 'application/pdf' || type === 'pdf'
}

export const IS_FILE_WORD_OR_EXCEL = (type: string = ''): boolean => {
    return IS_TYPE_FILE_WORD(type) || IS_TYPE_FILE_EXCEL(type)
}

export const IS_FILE_WORD_OR_EXCEL_OR_PDF = (type: string = ''): boolean => {
    return IS_TYPE_FILE_PDF(type) || IS_FILE_WORD_OR_EXCEL(type)
}

export const sortFileFromImageToPDF = <T>({
    data = [],
    key = 'type',
}: SortDataBase<T>): T[] => {
    return data.sort((a, b) => {
        const isImageA = !IS_TYPE_FILE_PDF(a[key])
        const isImageB = !IS_TYPE_FILE_PDF(b[key])
        const isPdfA = IS_TYPE_FILE_PDF(a[key])
        const isPdfB = IS_TYPE_FILE_PDF(b[key])

        if (isImageA && !isImageB) return -1
        if (!isImageA && isImageB) return 1
        if (isPdfA && !isPdfB) return -1
        if (!isPdfA && isPdfB) return 1

        return 0
    })
}

export const sortDataByNameWithOrder = <T>({
    data = [],
    key = 'name',
    isOrderASC = true,
}: SortDataBase<T>): T[] => {
    return data.sort((a, b) => {
        const nameA = lowerCase(a[key])
        const nameB = lowerCase(b[key])

        if (nameA < nameB) {
            return isOrderASC ? -1 : 1
        } else if (nameA > nameB) {
            return isOrderASC ? 1 : -1
        } else {
            return 0
        }
    })
}

export const sortDataByDate = <T>({
    data = [],
    key = 'createdAt',
    format = 'DD/MM/YYYY HH:mm:ss',
    isOrderASC = true,
}: SortDataBase<T>): T[] => {
    return data.sort((a, b) => {
        const dateA = moment(a[key], format).valueOf()
        const dateB = moment(b[key], format).valueOf()

        if (isOrderASC) {
            return dateA - dateB
        } else {
            return dateB - dateA
        }
    })
}

export const sortDataByName = <T>({
    data = [],
    key = 'name',
}: SortDataBase<T>): T[] => {
    return data.sort((a, b) => {
        const nameA = lowerCase(a[key])
        const nameB = lowerCase(b[key])

        if (nameA < nameB) {
            return -1
        }

        if (nameB > nameA) {
            return 1
        }

        return 0
    })
}

export const checkFileTypeFromUrl = (
    url: string = '',
    checkType: (type: string) => boolean,
): boolean => {
    const segments = url.split('.')
    const extension = segments[segments.length - 1]
    return checkType(lowerCase(extension))
}
