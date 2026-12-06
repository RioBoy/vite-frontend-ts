import * as api from '@/helper/base/api.helper'
import { NETWORK_API_TOKEN } from '@/config/env.config'

const BearerTokenNetwork = String(NETWORK_API_TOKEN)

export const _configHeadBodyNetwork = () => ({
    Authorization: `Bearer ${BearerTokenNetwork}`,
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'Access-Control-Allow-Origin': '*',
})

export const _shapeNetworkMethodGet = (
    url: string,
    tokenCancel: string = '',
) => {
    const others = tokenCancel ? { ...api.useCancelToken(tokenCancel) } : {}

    return api
        .get(url, others, _configHeadBodyNetwork())
        .then((res: any) => {
            return res.data
        })
        .catch((err: any) => {
            console.log(err)
        })
}

export const _shapeNetworkMethodGetSearch = <T extends object>(
    url: string,
    search: T = {} as T,
    tokenCancel: string = '',
) => {
    return _shapeNetworkMethodGet(url + api.queryFilter(search), tokenCancel)
}

export const _shapeNetworkMethodPost = <T extends object>(
    url: string,
    formRequest: T = {} as T,
    tokenCancel: string = '',
) => {
    const others = tokenCancel ? { ...api.useCancelToken(tokenCancel) } : {}

    return api
        .post(url, formRequest, others, _configHeadBodyNetwork())
        .then((res: any) => {
            return res.data
        })
        .catch((err: any) => {
            console.log(err)
        })
}
