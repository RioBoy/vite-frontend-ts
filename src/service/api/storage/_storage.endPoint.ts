import { BASE_API_STORAGE, BASE_API_WEB_STORAGE } from '@/config/env.config'

export const SrvStorageLink = (path = '') => `${BASE_API_STORAGE}/link/${path}`

export const SrvStorageToken = (id = '') =>
    `${BASE_API_WEB_STORAGE}/assets/folders/accesses/${id}/token`
