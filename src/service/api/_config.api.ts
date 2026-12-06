import { isEmpty } from 'lodash'
import * as api from '@/helper/base/api.helper'
import { LS_TOKEN } from '@/config/localStorage.config'
import { getLocalStorage } from '@/helper/base/localStorage.helper'
import { isSuccess } from '@/helper/base/condition.helper'
import { manageHandleTokenExpired } from '@/helper/base/manageAuth.helper'
import {
    notifyAPIError,
    notifyError,
    notifySuccess,
} from '@/helper/base/notifyGeneral.helper'
import { APIResponse } from '@/type/resultAPI.type'
import { UrlCRUDType } from './type/config.type'

export const _configHeadBody = () => ({
    Authorization: `Bearer ${getLocalStorage(LS_TOKEN) || ''}`,
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    web_access_token: getLocalStorage(LS_TOKEN) || '',
    Token: getLocalStorage(LS_TOKEN) || '',
})

export const _shapeMethodGet = (
    url: string,
    tokenCancel: string = '',
    isMsgCatch: boolean = true,
): Promise<APIResponse> => {
    const others = tokenCancel ? { ...api.useCancelToken(tokenCancel) } : {}

    return api
        .get(url, others, _configHeadBody())
        .then((res: any) => {
            if (isSuccess(res.data)) {
                return res.data
            } else {
                return null
            }
        })
        .catch((err: any) => {
            if (err && err.response && err.response.status === 401) {
                manageHandleTokenExpired()
            } else {
                if (isMsgCatch) {
                    if (isEmpty(tokenCancel) || api.argCatchMsg(err)) {
                        //
                    } else {
                        //
                    }
                }
            }
        })
}

export const _shapeMethodPost = <T extends object>(
    url: string,
    payload: T = {} as T,
    isMsgSuccess: boolean = true,
    tokenCancel: string = '',
    isFormData: boolean = false,
    isMsgError: boolean = true,
): Promise<APIResponse> => {
    const others = tokenCancel ? {} : {}
    others['validateStatus'] = (status: number) => {
        return true
    }

    const newConfigHeads = {}
    if (isFormData) {
        newConfigHeads['Content-Type'] = 'multipart/form-data'
    }

    return api
        .post(url, payload, others, {
            ..._configHeadBody(),
            ...newConfigHeads,
        })
        .then((res: any) => {
            if (isSuccess(res.data)) {
                if (isMsgSuccess) {
                    notifySuccess(res.data.status.message || 'Success')
                }
            } else {
                if (isMsgError) {
                    notifyAPIError(res.data.status, true)
                }
            }

            return res.data
        })
        .catch((err: any) => {
            if (err && err.response && err.response.status === 401) {
                manageHandleTokenExpired()
            } else {
                if (tokenCancel && api.argCatchMsg(err)) {
                    notifyError(err.message)
                } else {
                    //
                }
            }
        })
}

export const _shapeMethodPut = <T extends object>(
    url: string,
    payload: T = {} as T,
    isMsgSuccess: boolean = true,
    tokenCancel: string = '',
    isFormData: boolean = false,
    isMsgError: boolean = true,
): Promise<APIResponse> => {
    const others = tokenCancel ? {} : {}
    others['validateStatus'] = (status: number) => {
        return true
    }

    const newConfigHeads = {}
    if (isFormData) {
        newConfigHeads['Content-Type'] = 'multipart/form-data'
    }

    return api
        .put(url, payload, others, {
            ..._configHeadBody(),
            ...newConfigHeads,
        })
        .then((res: any) => {
            if (isSuccess(res.data)) {
                if (isMsgSuccess) {
                    notifySuccess(res.data.status.message || 'Success')
                }
            } else {
                if (isMsgError) {
                    notifyAPIError(res.data.status, true)
                }
            }

            return res.data
        })
        .catch((err: any) => {
            if (err && err.response && err.response.status === 401) {
                manageHandleTokenExpired()
            } else {
                if (tokenCancel && api.argCatchMsg(err)) {
                    notifyError(err.message)
                } else {
                    //
                }
            }
        })
}

export const _shapeMethodPatch = <T extends object>(
    url: string,
    payload: T = {} as T,
    isMsgSuccess: boolean = true,
    tokenCancel: string = '',
    isFormData: boolean = false,
): Promise<APIResponse> => {
    const others = tokenCancel ? {} : {}
    others['validateStatus'] = (status: number) => {
        return true
    }

    const newConfigHeads = {}
    if (isFormData) {
        newConfigHeads['Content-Type'] = 'multipart/form-data'
    }

    return api
        .patch(url, payload, others, {
            ..._configHeadBody(),
            ...newConfigHeads,
        })
        .then((res: any) => {
            if (isSuccess(res.data)) {
                if (isMsgSuccess) {
                    notifySuccess(res.data.status.message || 'Success')
                }
            } else {
                notifyAPIError(res.data.status, true)
            }

            return res.data
        })
        .catch((err: any) => {
            if (err && err.response && err.response.status === 401) {
                manageHandleTokenExpired()
            } else {
                if (tokenCancel && api.argCatchMsg(err)) {
                    notifyError(err.message)
                } else {
                    //
                }
            }
        })
}

export const _shapeMethodDel = <T extends object>(
    url: string,
    tokenCancel: string = '',
    isMsgSuccess: boolean = true,
    payload: T = {} as T,
): Promise<APIResponse> => {
    const others = tokenCancel ? {} : {}

    return api
        .del(url, payload, others, _configHeadBody())
        .then((res: any) => {
            if (isSuccess(res.data)) {
                if (isMsgSuccess) {
                    notifySuccess(res.data.status.message || 'Success')
                }
            } else {
                //
            }

            return res.data
        })
        .catch((err: any) => {
            if (err && err.response && err.response.status === 401) {
                manageHandleTokenExpired()
            } else {
                if (tokenCancel && api.argCatchMsg(err)) {
                    if (
                        err &&
                        err.response &&
                        err.response.data?.status?.code === 400 &&
                        err.response.data?.status?.internalMsg
                    ) {
                        notifyError(err.response.data?.status?.internalMsg)
                    } else {
                        notifyError(err.response.data?.status?.message)
                    }
                } else {
                    return api.argCancelToken(err)
                }
            }
        })
}

export const _shapeMethodGetSearch = <T extends object>(
    url: string,
    search: T = {} as T,
    tokenCancel: string = '',
    isMsgSuccess: boolean = true,
): Promise<APIResponse> => {
    return _shapeMethodGet(url + api.queryFilter(search), tokenCancel)
}

export const _shapeMethodGetDownload = <T extends object>(
    url: string,
    search: T = {} as T,
    fileName: string = 'file-download',
    tokenCancel: string = '',
    isMsgSuccess: boolean = true,
): Promise<APIResponse> => {
    const others = {}
    others['responseType'] = 'blob'

    return api
        .get(url + api.queryFilter(search), others, {
            Accept: '*/*',
            ..._configHeadBody(),
        })
        .then((res: any) => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data]))

                const tagA = document.createElement('a')
                tagA.href = url
                tagA.download = fileName
                tagA.click()
                window.URL.revokeObjectURL(url)
            }

            return res.data
        })
        .catch((err: any) => {
            if (isEmpty(tokenCancel) || api.argCatchMsg(err)) {
                //
            } else {
                return api.argCancelToken(err)
            }
        })
}

export const _shapeObjectMethodCRUD = (
    urlCRUD: UrlCRUDType,
    tokenCancel: string = 'tc',
) => {
    return {
        list: <T extends object>(
            search: T = {} as T,
            optionalTCFeature: string = '',
        ): Promise<APIResponse> =>
            _shapeMethodGetSearch(
                urlCRUD.main,
                search,
                tokenCancel + 'list' + urlCRUD.main + optionalTCFeature,
            ),
        detail: (id: string | number): Promise<APIResponse> =>
            _shapeMethodGet(
                urlCRUD.detail(id),
                tokenCancel + 'detail' + urlCRUD.main,
            ),
        add: <T extends object>(
            formRequest: T = {} as T,
        ): Promise<APIResponse> => _shapeMethodPost(urlCRUD.main, formRequest),
        addWithData: <T extends object>(
            formRequest: T = {} as T,
            isMsgError: boolean = true,
        ): Promise<APIResponse> =>
            _shapeMethodPost(
                urlCRUD.main,
                formRequest,
                true,
                '',
                true,
                isMsgError,
            ),
        update: <T extends object>(
            id: string | number,
            formRequest: T = {} as T,
            isMsgError: boolean = true,
        ): Promise<APIResponse> =>
            _shapeMethodPut(
                urlCRUD.update(id),
                formRequest,
                true,
                '',
                false,
                isMsgError,
            ),
        patch: <T extends object>(
            id: string | number,
            formRequest: T = {} as T,
        ): Promise<APIResponse> =>
            _shapeMethodPatch(urlCRUD.update(id), formRequest),
        updateWithData: <T extends object>(
            id: string | number,
            formRequest: T = {} as T,
            isSlashUpdate: boolean = false,
            isMsgError: boolean = true,
        ): Promise<APIResponse> =>
            _shapeMethodPost(
                urlCRUD.update(id, isSlashUpdate),
                formRequest,
                true,
                '',
                true,
                isMsgError,
            ),
        delete: (
            id: string | number,
            optionalTCFeature: string = '',
        ): Promise<APIResponse> =>
            _shapeMethodDel(
                urlCRUD.delete(id),
                optionalTCFeature ? tokenCancel + 'delete' + urlCRUD.main : '',
            ),
    }
}
