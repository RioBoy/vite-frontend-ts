import { useLocation } from 'react-router-dom'
import { isArray, isEmpty } from 'lodash'
import { objDataSearchOther } from '@/config/objectPassState.config'
import { RESTORE_COUNT, RESTORE_STATE } from '@/config/advanceSearch.config'
import { LocationState } from './type/hook.type'

const useLocationStateHook = (
    params: string[] = [],
    isDataSearch: boolean = true,
) => {
    const location = useLocation()
    const dataState = (location.state || {}) as LocationState

    const newParams: Record<string, any> = {}

    if (params && isArray(params)) {
        params.forEach((vm) => {
            if (!isEmpty(dataState[vm])) {
                newParams[vm] = dataState[vm]
            }
        })
    }

    return {
        ...Object.assign(
            newParams,
            isDataSearch
                ? {
                      ...objDataSearchOther(dataState?.[RESTORE_STATE] || {}, {
                          [RESTORE_COUNT]: dataState?.[RESTORE_COUNT] || {},
                      }),
                      ...dataState,
                  }
                : { ...dataState },
        ),
    }
}

export default useLocationStateHook
