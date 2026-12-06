import { useLayoutEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { StyleProvider } from '@ant-design/cssinjs'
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
        // Style antd masuk `@layer antd` (di bawah `custom`), lihat
        // asset/theme/base/_layer.scss.
        <StyleProvider layer>
            <RouterProvider router={dataRoutes} />
            <ConfirmAuthExpired />
        </StyleProvider>
    )
}

ReactDOM.createRoot(document.getElementById('root')!).render(<RenderApp />)
