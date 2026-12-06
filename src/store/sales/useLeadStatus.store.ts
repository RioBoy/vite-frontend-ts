import { useLayoutEffect } from 'react'
import { isEmpty } from 'lodash'
import { useStore } from 'zustand'
import { DefaultConfigStore } from '@/type/store.type'
import { listLeadStatus } from '@/service/api/sales/lead.api'
import { configStoreWithAPI } from '../_config.store'

const configUseStore = configStoreWithAPI(listLeadStatus)

const defaultConfig: DefaultConfigStore = {
    isRunByDefault: true,
    isFormatList: true,
    formatBy: ['id', 'name'],
}

const useLeadStatusStore = (passConfig: DefaultConfigStore = {}) => {
    const config: DefaultConfigStore = { ...defaultConfig, ...passConfig }

    const { __list, __isLoading, __handleGet } = useStore(
        configUseStore,
        (state) => state,
    )

    const configList = () => {
        if (config.isFormatList) {
            return __list.map((vm) => ({
                value: vm[config.formatBy[0]],
                label: vm[config.formatBy[1]],
            }))
        }

        return __list
    }

    useLayoutEffect(() => {
        if (!__isLoading && isEmpty(__list)) {
            if (config.isRunByDefault) {
                __handleGet()
            }
        }
    }, [])

    return {
        __list: configList(),
        __isLoading,
        __handleGetDataStore: __handleGet,
    }
}

export default useLeadStatusStore
