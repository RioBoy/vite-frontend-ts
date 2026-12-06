import { useState, useEffect } from 'react'
import { hideSidebar, showSidebar } from '@/helper/base/actionSidebar.helper'
import { isSuccess } from '@/helper/base/condition.helper'
import { ConfigDetail, DataConfigDetail } from '../type/hook.type'

const defaultDataConfig: DataConfigDetail = {
    urlAPI: async () => ({}),
    isCallAPI: true,
    isHideSidebar: false,
    triggerBy: '',
    isUseOld: true,
}

const useDataDetailHook = <T extends object>(config: ConfigDetail = {}) => {
    const mergedConfig: DataConfigDetail = { ...defaultDataConfig, ...config }

    const [detail, setDetail] = useState<T>({} as T)
    const [isLoading, setIsLoading] = useState<boolean>(true)

    const _handleSetDetail = (value: T = {} as T) => {
        setDetail((prevState) => {
            return mergedConfig.isUseOld
                ? {
                      ...prevState,
                      ...value,
                  }
                : { ...value }
        })
    }

    const _handleIsLoading = (newIsLoading: boolean = false) => {
        setIsLoading(newIsLoading)
    }

    const _getData = () => {
        _handleIsLoading(true)

        if (mergedConfig.isCallAPI) {
            mergedConfig.urlAPI().then((resData) => {
                setIsLoading(false)
                if (isSuccess(resData)) {
                    const result = resData.result as T

                    _handleSetDetail(result)
                }
            })
        } else {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        _getData()

        if (mergedConfig.isHideSidebar) hideSidebar()

        return () => {
            if (mergedConfig.isHideSidebar) showSidebar()
        }
    }, [mergedConfig.triggerBy])

    return {
        __detail: detail,
        __isLoading: isLoading,
        __actionUpdate: (newDetail: T) => _handleSetDetail(newDetail),
        __actionReload: () => _getData(),
    }
}

export default useDataDetailHook
