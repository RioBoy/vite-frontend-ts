import { BASE_API, BASE_API_STORAGE_LINK } from '@/config/env.config'

export const actionRemoveBaseApiUrlHelper = (path: string = ''): string => {
    const convertPath = path.replace(BASE_API, '')

    return convertPath
}

export const actionRemoveBaseApiStorageUrlHelper = (
    path: string = '',
): string => {
    const convertPath = path.replace(BASE_API_STORAGE_LINK, '')

    return convertPath
}
