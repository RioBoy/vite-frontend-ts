import { Route } from 'react-router-dom'
import SuspenseLayout from '@/component/layout/Suspense.layout'
import actionRemoveBaseURLHelper from '@/helper/base/actionRemoveBaseURL.helper'
import authPath from '@/path/auth.path'

// Pages
import LoginPage from '@/page/auth/Login.page'

const AuthRoute = () => {
    return (
        <Route>
            <Route
                path={actionRemoveBaseURLHelper(authPath.login)}
                element={
                    <SuspenseLayout titlePage="Login" isCheckPermission={false}>
                        <LoginPage />
                    </SuspenseLayout>
                }
            />
        </Route>
    )
}

export default AuthRoute
