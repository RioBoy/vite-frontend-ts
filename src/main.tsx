import { useLayoutEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
// antd v5 di React 19 (render popup/notification). Hapus setelah naik ke antd 6.
import '@ant-design/v5-patch-for-react-19'
import '@/asset/theme/theme-config.scss'
import loadBootstrapHelper from '@/helper/base/loadBootstrap.helper'
import App from '@/App'
import ConfirmAuthExpired from '@/common/misc/ConfirmAuthExpired'
import { basenameRoute } from '@/config/base/objectPath.config'

// Standalone: seluruh URL ditangani App (route privat, login, redirect `/`, 404).
const dataRoutes = createBrowserRouter([
    { path: basenameRoute + '/*', element: <App /> },
])

const RenderApp = () => {
    useLayoutEffect(() => {
        loadBootstrapHelper()
    }, [])

    return (
        <>
            <RouterProvider router={dataRoutes} />
            <ConfirmAuthExpired />
        </>
    )
}

ReactDOM.createRoot(document.getElementById('root')!).render(<RenderApp />)
