import { FC, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Page404Layout from '@/component/layout/Page404.layout'
import SuspenseLayout from '@/component/layout/Suspense.layout'
import MainLayoutWrap from '@/component/wrapping/MainLayout.wrap'
import actionRemoveBaseURLHelper from '@/helper/base/actionRemoveBaseURL.helper'
import dashboardPath from '@/path/dashboard.path'
import examplePath from '@/path/example.path'

// Routes
import AuthRoute from '@/route/Auth.route'
import { AppProps } from '@/type/app.type'

// Pages
const DashboardPage = lazy(() => import('@/page/dashboard/Dashboard.page'))

const ExampleTestPage = lazy(
    () => import('@/page/example/test/ExampleTest.page'),
)
const ExampleNestablePage = lazy(
    () => import('@/page/example/nestable/ExampleNestable.page'),
)
const ExampleGoogleMapsPage = lazy(
    () => import('@/page/example/googleMaps/ExampleGoogleMaps.page'),
)
const ExampleOpenStreetMapPage = lazy(
    () => import('@/page/example/openStreetMap/ExampleOpenStreetMap.page'),
)
const ExampleCoverageAreaOsmPage = lazy(
    () => import('@/page/example/coverageAreaOsm/ExampleCoverageAreaOsm.page'),
)
const ExampleThemePreviewPage = lazy(
    () => import('@/page/example/themePreview/ExampleThemePreview.page'),
)

const App: FC<AppProps> = ({ isDevelopment = false }) => {
    return (
        <>
            <Routes>
                {/*Private Page's*/}
                <Route element={<MainLayoutWrap />}>
                    <Route
                        path={actionRemoveBaseURLHelper(dashboardPath.main)}
                        element={
                            <SuspenseLayout
                                titleNavbar="Dashboard"
                                isCheckPermission={false}>
                                <DashboardPage />
                            </SuspenseLayout>
                        }
                    />

                    <Route
                        path={actionRemoveBaseURLHelper(examplePath.test.main)}
                        element={
                            <SuspenseLayout
                                titleNavbar="Test"
                                isCheckPermission={false}>
                                <ExampleTestPage />
                            </SuspenseLayout>
                        }
                    />

                    <Route
                        path={actionRemoveBaseURLHelper(
                            examplePath.nestable.main,
                        )}
                        element={
                            <SuspenseLayout
                                titleNavbar="Nestable"
                                isCheckPermission={false}>
                                <ExampleNestablePage />
                            </SuspenseLayout>
                        }
                    />

                    <Route
                        path={actionRemoveBaseURLHelper(
                            examplePath.googleMaps.main,
                        )}
                        element={
                            <SuspenseLayout
                                titleNavbar="Google Maps"
                                isCheckPermission={false}>
                                <ExampleGoogleMapsPage />
                            </SuspenseLayout>
                        }
                    />

                    <Route
                        path={actionRemoveBaseURLHelper(
                            examplePath.openStreetMap.main,
                        )}
                        element={
                            <SuspenseLayout
                                titleNavbar="OpenStreetMap"
                                isCheckPermission={false}>
                                <ExampleOpenStreetMapPage />
                            </SuspenseLayout>
                        }
                    />

                    <Route
                        path={actionRemoveBaseURLHelper(
                            examplePath.coverageAreaOsm.main,
                        )}
                        element={
                            <SuspenseLayout
                                titleNavbar="Coverage Area (OSM)"
                                isCheckPermission={false}>
                                <ExampleCoverageAreaOsmPage />
                            </SuspenseLayout>
                        }
                    />

                    <Route
                        path={actionRemoveBaseURLHelper(
                            examplePath.themePreview.main,
                        )}
                        element={
                            <SuspenseLayout
                                titleNavbar="Theme Preview"
                                isCheckPermission={false}>
                                <ExampleThemePreviewPage />
                            </SuspenseLayout>
                        }
                    />

                    <Route
                        path="/"
                        element={<Navigate to={dashboardPath.main} replace />}
                    />

                    <Route
                        path="*"
                        element={
                            <SuspenseLayout
                                titlePage="Page Not Found - 404"
                                isCheckPermission={false}>
                                <Page404Layout to={dashboardPath.main} />
                            </SuspenseLayout>
                        }
                    />
                </Route>

                {/*Public Page's*/}
                {isDevelopment ? AuthRoute() : null}

                <Route path="/*" element={<Page404Layout />} />
            </Routes>
        </>
    )
}

export default App
