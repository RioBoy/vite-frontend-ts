import { FC } from 'react'
import { Outlet } from 'react-router-dom'
import PrivatePageWrap from '@/component/wrapping/PrivatePage.wrap'
import SidebarLayout from '@/component/layout/Sidebar.layout'
import NavbarLayout from '@/component/layout/Navbar.layout'
import { WrapGlobalPrivateContext } from '@/context/GlobalPrivate.context'
import { MainLayoutProps } from './type/wrapping.type'

const MainLayoutWrap: FC<MainLayoutProps> = ({ children }) => {
    return (
        <>
            <PrivatePageWrap>
                <WrapGlobalPrivateContext>
                    <NavbarLayout />
                    <SidebarLayout />

                    <div className="page-container" key="wp-page-container">
                        <div
                            className="page-content-wrapper"
                            key="wp-page-content-wrapper">
                            <div className="content" key="wp-content">
                                <div className="container-fluid">
                                    <Outlet />
                                    {children}
                                </div>
                            </div>
                        </div>
                    </div>
                </WrapGlobalPrivateContext>
            </PrivatePageWrap>
        </>
    )
}

export default MainLayoutWrap
