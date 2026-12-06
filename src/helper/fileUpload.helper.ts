import { v4 as uuid } from 'uuid'
import { isObject } from 'lodash'

export const generateUploadFileUniqueID = (
    name: string = 'file-upload',
): string => {
    return name + '-' + uuid()
}

export const DEFAULT_UPLOAD_ID: string = generateUploadFileUniqueID()
export const INITIAL_UPLOAD_ID: string =
    generateUploadFileUniqueID('initial-upload')

const _mapFileConfig = <
    T extends { file?: File | string; mimeType: string; link?: string },
>(
    vm: T,
    key: keyof T,
) => {
    const { file, mimeType, ...rest } = vm

    if (typeof file === 'string') {
        return {
            ...rest,
            [key]: file,
            mimeType,
        } as T
    }

    if (isObject(file)) {
        return {
            ...rest,
            file,
            mimeType,
        } as T
    }

    return vm
}

export const configSingleFileUploadOrExisting = <
    T extends { file?: File | string; mimeType: string; link?: string },
>(
    dataFile?: T,
    key: keyof T = 'link',
): T => {
    if (!dataFile) return dataFile

    return _mapFileConfig(dataFile, key)
}

export const configFileUploadOrExisting = <
    T extends { file?: File | string; mimeType: string; link?: string },
>(
    dataFile: T[] = [],
    key: keyof T = 'link',
): T[] => dataFile.map((vm) => _mapFileConfig(vm, key))

export const formatFileSize = (size: string | number): string => {
    const bytes = typeof size === 'string' ? parseInt(size, 10) : size
    const BYTES_PER_UNIT = 1000

    if (!bytes || isNaN(bytes)) return '0 B'

    if (bytes < BYTES_PER_UNIT) {
        return `${bytes} B`
    }

    const kb = bytes / BYTES_PER_UNIT
    if (kb < BYTES_PER_UNIT) {
        return `${kb.toFixed(kb < 10 ? 1 : 0)} KB`
    }

    const mb = kb / BYTES_PER_UNIT
    return `${mb.toFixed(mb < 10 ? 1 : 0)} MB`
}
