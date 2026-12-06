import { useState, useEffect } from 'react'
import { isEmpty } from 'lodash'
import {
    getLocalStorage,
    setLocalStorage,
} from '@/helper/base/localStorage.helper'
import { LS_ACCOUNT } from '@/config/localStorage.config'
import { authGetProfile } from '@/service/api/auth/auth.api'
import { isSuccess } from '@/helper/base/condition.helper'

interface Profile {
    id?: number | string
    fullName?: string
    email?: string
    [key: string]: any
}

const useProfileHook = () => {
    const [profile, setProfile] = useState<Profile | null | object>({})
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const _getData = () => {
        setIsLoading(true)

        authGetProfile()
            .then((resData) => {
                setIsLoading(false)

                if (isSuccess(resData)) {
                    setProfile(resData.result)
                    setLocalStorage(LS_ACCOUNT, JSON.stringify(resData.result))
                }
            })
            .catch((err) => {
                setIsLoading(false)
            })
    }

    useEffect(() => {
        const defaultDataAccount = JSON.parse(getLocalStorage(LS_ACCOUNT)) || {}

        if (isEmpty(defaultDataAccount)) {
            _getData()
        } else {
            setProfile(defaultDataAccount)
        }
    }, [])

    return {
        __profile: profile,
        __isLoading: isLoading,
        __actionReloadProfile: () => _getData(),
    }
}

export default useProfileHook
