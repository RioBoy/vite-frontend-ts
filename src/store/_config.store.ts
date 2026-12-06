import { createStore } from 'zustand/vanilla'
import { isSuccess } from '@/helper/base/condition.helper'

interface ResData {
    result?: any
    pagination?: any
    status?: {
        code: number
    }
}

interface StoreState {
    __list: any[]
    __multiList: any[]
    __listOption: any[]
    __isLoading: boolean
    __isReload: boolean
    __pagination: any
    __search: any

    __handleGet: (key?: any) => void
    __handleGetMultiList: (search?: any, key?: any) => void

    __handleReload: (search?: any) => void
    __handleUpdate: (newData: any, index: number) => void
}

type UrlAPIFunction = (search: any) => Promise<ResData>

export const configStoreWithAPI = (
    urlAPI: UrlAPIFunction = () => Promise.resolve({}),
    parameterByList: string = '',
) =>
    createStore<StoreState>((set, get) => ({
        __list: [],
        __multiList: [],
        __listOption: [],
        __isLoading: false,
        __isReload: false,
        __pagination: {},
        __search: {},

        // Reduce / Handle
        __handleGet: (passKeyMultiList = '') => {
            const {
                __isLoading,
                __list = [],
                __isReload,
                __search,
                __multiList,
            } = get()

            if ((!__isLoading && __list.length < 1) || __isReload) {
                set((state) => ({
                    ...state,
                    __isLoading: true,
                    __isReload: false,
                }))

                urlAPI(__search).then((resData) => {
                    let newDataList = []
                    let newPagination = {}
                    const newMultiList = {
                        ...__multiList,
                    }

                    if (isSuccess(resData)) {
                        newDataList = parameterByList
                            ? resData.result[parameterByList]
                            : resData.result || []

                        newPagination = resData?.pagination
                            ? resData.pagination
                            : {}

                        if (passKeyMultiList) {
                            newMultiList[passKeyMultiList] = newDataList
                        }
                    }

                    set((state) => ({
                        ...state,
                        __isLoading: false,
                        __list: newDataList,
                        __pagination: newPagination,
                        __multiList: newMultiList,
                    }))
                })
            }
        },

        // For List Dynamic
        __handleGetMultiList: (passSearch = {}, passKey = '') => {
            const { __search, __handleGet, __multiList } = get()

            const isAvailablePassKey = passKey in __multiList

            if (passKey && !isAvailablePassKey) {
                set((state) => ({
                    ...state,
                    __search: {
                        ...__search,
                        ...passSearch,
                    },
                    __multiList: {
                        ...__multiList,
                        [passKey]: [],
                    },
                    __isReload: true,
                }))

                __handleGet(passKey)
            }
        },

        __handleReload: (search = {}) => {
            const { __handleGet } = get()

            set((state) => ({
                ...state,
                __isLoading: true,
                __isReload: true,
                __search: search,
            }))
            __handleGet()
        },
        __handleUpdate: (newData: any, index: number) => {},
    }))
