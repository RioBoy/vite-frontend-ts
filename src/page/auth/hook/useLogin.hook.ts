import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LS_TOKEN, LS_WELCOME } from '@/config/localStorage.config'
import { isSuccess } from '@/helper/base/condition.helper'
import {
    clearLocalStorage,
    getLocalStorage,
    setLocalStorage,
} from '@/helper/base/localStorage.helper'
import dashboardPath from '@/path/dashboard.path'
import { authLogin } from '@/service/api/auth/auth.api'
import { settingClassNameHTMLMain } from '@/helper/base/actionSettingLayout.helper'
import { loginMainParam } from '../param/auth.param'
import { LoginMainType } from '../type/auth.type'

const useLoginHook = () => {
    const isAuth = getLocalStorage(LS_TOKEN)
    const navigate = useNavigate()

    const [formRequest, setFormRequest] = useState<LoginMainType>({
        ...loginMainParam,
    })

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const _handleChange = (name: string, value: unknown) => {
        setFormRequest((prevState) => ({
            ...prevState,
            [name]: value,
        }))
    }

    const _handleSubmit = () => {
        setIsLoading(true)

        authLogin(formRequest).then((resData) => {
            setIsLoading(false)
            if (isSuccess(resData)) {
                setLocalStorage(LS_TOKEN, resData.result.token)
                navigate(dashboardPath.main)
            }
        })
    }

    useEffect(() => {
        if (isAuth) {
            navigate(dashboardPath.main)
        } else {
            clearLocalStorage(LS_WELCOME)
            settingClassNameHTMLMain()
        }
    }, [])

    return {
        __formRequest: formRequest,
        __isLoading: isLoading,
        __setFormRequest: setFormRequest,
        __handleChange: _handleChange,
        __handleSubmit: _handleSubmit,
    }
}

export default useLoginHook
