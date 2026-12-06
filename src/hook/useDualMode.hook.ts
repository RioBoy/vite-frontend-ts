import { useEffect, useState } from 'react'
import { isEmpty } from 'lodash'
import {
    getLocalStorage,
    setLocalStorage,
} from '@/helper/base/localStorage.helper'
import { CARD_MODE_KEY, TABLE_MODE_KEY } from '@/config/dualMode.config'
import { LS_SETTING_MODE } from '@/config/localStorage.config'
import { DualModeHook, SettingMode } from './type/hook.type'

const useDualModeHook = ({
    page = '',
    feature = '',
    initialMode = TABLE_MODE_KEY,
    allowedMode = [TABLE_MODE_KEY, CARD_MODE_KEY],
    isAutoSetMode = true,
}: DualModeHook) => {
    const [currentMode, setCurrentMode] = useState<SettingMode>({
        page,
        feature,
        mode: initialMode,
    })

    const [settingMode, setSettingMode] = useState<SettingMode[]>([])

    const _handleCurrentMode = () => {
        const nextMode =
            currentMode.mode === allowedMode[0]
                ? allowedMode[1]
                : allowedMode[0]

        const newMode: SettingMode = {
            page,
            feature,
            mode: nextMode,
        }

        setCurrentMode(newMode)
        _handleSettingMode(newMode)
    }

    const _handleSettingMode = (dataMode: SettingMode = null) => {
        if (isEmpty(dataMode)) return

        setSettingMode((prevState) => {
            const newPrevState = [...prevState]

            const idxMode = newPrevState.findIndex(
                (e) =>
                    e.page === dataMode.page && e.feature === dataMode.feature,
            )

            if (idxMode > -1) {
                newPrevState[idxMode] = dataMode
            } else {
                newPrevState.push(dataMode)
            }

            setLocalStorage(LS_SETTING_MODE, JSON.stringify(newPrevState))

            return newPrevState
        })
    }

    const _handleSettingModeLS = () => {
        const dataModeLS = JSON.parse(
            getLocalStorage(LS_SETTING_MODE) || '[]',
        ) as SettingMode[]

        if (isEmpty(dataModeLS)) return null

        setSettingMode(dataModeLS)

        const findMode = dataModeLS.find(
            (e) => e.page === page && e.feature === feature,
        )

        if (!isEmpty(findMode) && allowedMode.includes(findMode.mode)) {
            setCurrentMode(findMode)
            return findMode
        }

        return null
    }

    useEffect(() => {
        const modeFromLS = _handleSettingModeLS()

        if (
            isEmpty(modeFromLS) &&
            !isEmpty(page) &&
            !isEmpty(initialMode) &&
            isAutoSetMode
        ) {
            const initial: SettingMode = {
                page,
                feature,
                mode: initialMode,
            }

            setCurrentMode(initial)
            _handleSettingMode(initial)
        }
    }, [])

    return {
        __currentMode: currentMode,
        __settingMode: settingMode,

        __actionCurrentMode: _handleCurrentMode,
    }
}

export default useDualModeHook
