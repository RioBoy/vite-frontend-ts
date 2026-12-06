import { FC, Suspense, useEffect } from 'react'
import {
    LOGO_OPENING_WAITING,
    LOGO_SPLASH_SCREEN_WHITE,
} from '@/config/logoPath.config'
import { useGlobalPrivateContext } from '@/context/GlobalPrivate.context'
import WrapPermissionLayout from './WrapPermission.layout'
import { SuspenseLayoutProps } from './type/layout.type'

const LoadingFallBack = () => (
    <div className="loading-space-screen">
        <div className="wrap-logo">
            <img
                src={LOGO_OPENING_WAITING}
                alt="Loading"
                className="load-animated-logo"
            />

            <img
                src={LOGO_SPLASH_SCREEN_WHITE}
                alt="Loading"
                className="load-animated-logo dark-mode-logo"
            />
        </div>
    </div>
)

const SuspenseLayout: FC<SuspenseLayoutProps> = ({
    children,
    titlePage = '',
    titleNavbar = '',
    permission = '',
    role = '',
    isOtherCheckBy = '',
    isCheckPermission = true,
}) => {
    const { __setTitleAll } = useGlobalPrivateContext()

    useEffect(() => {
        if (titleNavbar) {
            __setTitleAll(titleNavbar, titlePage)
        } else {
            document.title = titlePage || titleNavbar || 'Page'
        }
    }, [titlePage, titleNavbar])

    return (
        <Suspense fallback={<LoadingFallBack />}>
            {isCheckPermission ? (
                <WrapPermissionLayout
                    permission={permission}
                    role={role}
                    isOtherCheckBy={isOtherCheckBy}>
                    {children}
                </WrapPermissionLayout>
            ) : (
                children
            )}
        </Suspense>
    )
}

export default SuspenseLayout
