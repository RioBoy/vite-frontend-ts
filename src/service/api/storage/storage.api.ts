import { storageLinkHeaders } from '@/config/storage.config'
import { _shapeMethodPost } from '../_config.api'
import { _shapeMethodGetStorage } from './_storageConfig.api'
import { SrvStorageLink, SrvStorageToken } from './_storage.endPoint'

export const getStorageLink = (path = '', headers = storageLinkHeaders()) =>
    _shapeMethodGetStorage(SrvStorageLink(path), headers)

export const generateStorageToken = (
    id = '',
    formRequest = {},
    isAlertSuccess = false,
) => _shapeMethodPost(SrvStorageToken(id), formRequest, isAlertSuccess)
