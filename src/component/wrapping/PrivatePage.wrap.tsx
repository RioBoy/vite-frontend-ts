import { FC, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getLocalStorage } from '@/helper/base/localStorage.helper'
import { LS_TOKEN } from '@/config/localStorage.config'
import authPath from '@/path/auth.path'
import { PrivatePageProps } from './type/wrapping.type'

const PrivatePageWrap: FC<PrivatePageProps> = ({ children }) => {
    const isAuth = getLocalStorage(LS_TOKEN)
    const navigate = useNavigate()

    useEffect(() => {
        if (!isAuth) {
            navigate(authPath.login)
        }
    }, [])

    return <>{isAuth ? children : null}</>
}

export default PrivatePageWrap
