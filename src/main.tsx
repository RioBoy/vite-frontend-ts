import { useLayoutEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import '@/asset/theme/theme-config.scss'
import loadBootstrapHelper from '@/helper/base/loadBootstrap.helper'
import App from '@/App'
import Page404Layout from '@/component/layout/Page404.layout'
import ConfirmAuthExpired from '@/common/misc/ConfirmAuthExpired'
import { basenameRoute } from '@/config/base/objectPath.config'
import { LOCAL_DEV_MODE, ROUTE_APP } from '@/config/env.config'

const allRoutes = [
    ...(LOCAL_DEV_MODE
        ? [
              { path: ROUTE_APP + '/*', element: <App isDevelopment /> },
              {
                  path: '/',
                  element: (
                      <Navigate to={basenameRoute + '/dashboard'} replace />
                  ),
              },
          ]
        : []),
    { path: '*', element: <Page404Layout /> },
]

const dataRoutes = createBrowserRouter(allRoutes)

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
