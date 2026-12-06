import { get, useCancelToken } from '@/helper/base/api.helper'
import { _configHeadBody } from '../_config.api'
import type { AxiosRequestConfig } from 'axios'

export const _shapeMethodGetStorage = (
    url: string = '',
    headers: AxiosRequestConfig['headers'] = {},
    tokenCancel?: string,
) => {
    const _token: AxiosRequestConfig =
        // eslint-disable-next-line react-hooks/rules-of-hooks
        tokenCancel ? { ...useCancelToken(tokenCancel) } : {}

    const _others: AxiosRequestConfig = {
        ..._token,
        responseType: 'blob',
    }

    const _headers: AxiosRequestConfig['headers'] = {
        ..._configHeadBody(),
        ...headers,
    }

    return get(url, _others, _headers)
}
