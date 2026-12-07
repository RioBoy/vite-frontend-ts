import { useLayoutEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, Navigate } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { StyleProvider } from '@ant-design/cssinjs'
// antd v5 di React 19 (render popup/notification). Hapus setelah naik ke antd 6.
import '@ant-design/v5-patch-for-react-19'
import '@/asset/theme/theme-config.scss'
import loadBootstrapHelper from '@/helper/base/loadBootstrap.helper'
import App from '@/App'
import Page404Layout from '@/component/layout/Page404.layout'
import ConfirmAuthExpired from '@/common/misc/ConfirmAuthExpired'
import { basenameRoute } from '@/config/base/objectPath.config'
import dashboardPath from '@/path/dashboard.path'

// Dev lokal varian mfe: aplikasi berjalan sendiri di `/<service>/*` dengan
// halaman login. Di dalam host, entry-nya `ShareApp.tsx` (tanpa file ini).
const dataRoutes = createBrowserRouter([
    { path: basenameRoute + '/*', element: <App isDevelopment /> },
    { path: '/', element: <Navigate to={dashboardPath.main} replace /> },
    { path: '*', element: <Page404Layout /> },
])

const RenderApp = () => {
    useLayoutEffect(() => {
        loadBootstrapHelper()
    }, [])

    return (
        // Style antd masuk `@layer antd` (di bawah `custom`), lihat
        // asset/theme/base/_layer.scss.
        <StyleProvider layer>
            <RouterProvider router={dataRoutes} />
            <ConfirmAuthExpired />
        </StyleProvider>
    )
}

ReactDOM.createRoot(document.getElementById('root')!).render(<RenderApp />)
