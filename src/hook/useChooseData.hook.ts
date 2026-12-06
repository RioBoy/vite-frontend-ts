import { useState } from 'react'
import { UseChooseData } from './type/hook.type'

const useChooseDataHook = <T = unknown>({
    defaultData = null,
    actions,
}: UseChooseData<T>) => {
    const [data, setData] = useState<T | null>(defaultData)

    const _handleChooseData = (passData: T | null = null) => {
        setData(passData)
        actions.nextStep(passData)
    }

    return {
        __data: data,
        __actions: {
            setData,
            chooseData: _handleChooseData,
        },
    }
}

export default useChooseDataHook
