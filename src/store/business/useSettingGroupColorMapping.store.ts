import { useLayoutEffect } from 'react'
import { isEmpty } from 'lodash'
import { useStore } from 'zustand'
import { getSettingGroupColorMapping } from '@/service/api/business/setting.api'
import { DefaultConfigStore } from '@/type/store.type'
import { formatGroupOptionColor } from '@/helper/color.helper'
import {
    ColorGroupMappingResponse,
    GroupOptionColor,
} from '@/common/dataForm/type/dataForm.type'
import { configStoreWithAPI } from '../_config.store'

const configUseStore = configStoreWithAPI(getSettingGroupColorMapping)

const defaultConfig: DefaultConfigStore = {
    isRunByDefault: true,
    isFormatList: true,
}

const useSettingGroupColorMappingStore = (
    passConfig: DefaultConfigStore = {},
) => {
    const config: DefaultConfigStore = { ...defaultConfig, ...passConfig }

    const { __list, __isLoading, __handleGet } = useStore(
        configUseStore,
        (state) => state,
    )

    const configList = (): GroupOptionColor[] | ColorGroupMappingResponse[] => {
        const list: ColorGroupMappingResponse[] = __list

        if (config.isFormatList) {
            return formatGroupOptionColor(list)
        }

        return list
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

export default useSettingGroupColorMappingStore
