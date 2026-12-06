import { Navigate, Outlet } from 'react-router-dom'
import { isEmpty } from 'lodash'
import { getLocalStorage } from '@/helper/base/localStorage.helper'
import { LS_TOKEN } from '@/config/localStorage.config'
import { manageLoginPath } from '@/helper/base/manageAuth.helper'

const ProtectedRoot = () => {
    const isAuth = getLocalStorage(LS_TOKEN)

    return isEmpty(isAuth) ? (
        <Navigate to={manageLoginPath} replace />
    ) : (
        <>
            <Outlet />
        </>
    )
}

export default ProtectedRoot
