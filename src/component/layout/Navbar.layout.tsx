import { FC, lazy, useState } from 'react'
import { Link } from 'react-router'
import {
    Cpu,
    Home3,
    LocationTick,
    Logout,
    Moon,
    Refresh,
    Sun1,
    Menu as IconSaxMenu,
} from 'iconsax-react'
import { Menu as FeatherMenu, Plus } from 'react-feather'
import defaultAvatar from '@/asset/image/avatar_small2x.jpeg'
import { sidebarToggleSize } from '@/helper/base/actionSidebar.helper'
import actionModal from '@/helper/base/actionModal.helper'
import {
    MDGeneralCheckCoverage,
    MDGeneralCheckOnu,
    MDGeneralServiceApp,
    MDLogout,
} from '@/config/modal.config'
import { defaultURLAvatarText } from '@/helper/base/generateAvatar.helper'
import {
    checkThemeMode,
    isDarkMode,
    isSuccess,
} from '@/helper/base/condition.helper'
import { authLogout, authRefreshAccess } from '@/service/api/auth/auth.api'
import { settingThemeMode } from '@/helper/base/actionThemeMode.helper'
import { useGlobalPrivateContext } from '@/context/GlobalPrivate.context'
import ModalConfirmLogout from '@/common/misc/ModalConfirmLogout'
import ButtonNavbarSearchServiceLoc from '@/common/misc/ButtonNavbarSearchServiceLoc'
import LoadingSpinner from '@/component/loading/LoadingSpinner'
import IconBase from '@/component/general/IconBase'
import ShortAddDropdownMenu from './_menu/ShortAddDropdown.menu'
import { NavbarProps } from './type/layout.type'

const NotificationList = lazy(
    () => import('@/component/layout/component/NotificationList'),
)

const NavbarLayout: FC<NavbarProps> = ({ title = '' }) => {
    const { __titleNavbar, __profile, __actions } = useGlobalPrivateContext()

    const [isLoadingRefreshAccess, setIsLoadingRefreshAccess] = useState(false)

    const _handleConfirmLogout = (isClose = false) => {
        actionModal(MDLogout, isClose)
    }

    const _handleRefreshAccess = () => {
        setIsLoadingRefreshAccess(true)

        authRefreshAccess().then((resData) => {
            setIsLoadingRefreshAccess(false)

            if (isSuccess(resData)) {
                __actions.reloadAccess()
            }
        })
    }

    return (
        <>
            <header className="navbar-main">
                <button
                    className="button-menu-mobile open-left"
                    type="button"
                    onClick={sidebarToggleSize}>
                    <FeatherMenu size={18} strokeWidth={1.3} />
                </button>

                <div className="d-block ms-2 me-3">
                    <h5 className="fw-400 title-of-page text-ellipsis-line-1">
                        {__titleNavbar || title}
                    </h5>
                </div>

                <div className="mx-auto d-none lg:d-block">
                    <ButtonNavbarSearchServiceLoc />
                </div>

                <ul className="list-unstyled topbar-menu d-flex align-items-center ms-auto mb-0 me-1">
                    <li
                        className="me-3 d-none sm:d-block"
                        id="navbar-link-created">
                        <button
                            className="d-flex btn-solid theme-primary btn-sm mt-0 btn-circle-icon"
                            id="dropdownMenuCreate"
                            type="button"
                            data-bs-toggle="menu"
                            data-bs-placement="bottom-end"
                            aria-expanded="false">
                            <Plus size={20} />
                        </button>
                        <div
                            className="menu topbar-dropdown-menu"
                            aria-labelledby="dropdownMenuCreate">
                            <ShortAddDropdownMenu />
                        </div>
                    </li>

                    <li className="me-3 d-none sm:d-block">
                        <a
                            href="#"
                            className="btn-link px-0 text-tint-100"
                            role="button"
                            onClick={() => actionModal(MDGeneralCheckOnu)}>
                            <IconBase icon={Cpu} variant="Bulk" size={24} />
                        </a>
                    </li>

                    <li className="me-3 d-none sm:d-block">
                        <a
                            href="#"
                            className="btn-link px-0 text-tint-100"
                            role="button"
                            onClick={() => actionModal(MDGeneralCheckCoverage)}>
                            <IconBase
                                icon={LocationTick}
                                variant="Bulk"
                                size={24}
                            />
                        </a>
                    </li>

                    <li
                        className="me-3 d-none sm:d-block"
                        // id="link-service-apps"
                    >
                        <a
                            href="#"
                            className="btn-link px-0 text-tint-100"
                            role="button"
                            // id="dropdownListServiceApps"
                            // data-bs-toggle="dropdown"
                            // aria-haspopup="true"
                            // aria-expanded="false"
                            onClick={() => actionModal(MDGeneralServiceApp)}>
                            <IconBase
                                icon={IconSaxMenu}
                                variant="Bulk"
                                size={24}
                            />
                        </a>
                        {/* /!*<div*!/
                 /!*   className="dropdown-menu topbar-dropdown-menu p-3"*!/
                 /!*   id="global-app-service"*!/
                 /!*   aria-labelledby="dropdownListServiceApps"*!/
                 /!*   style={{ width: '500px' }}>*!/
                 /!*   <h6 className="mb-3 fw-500">Menu App</h6>*!/
                 /!*   <h5 className="fw-normal text-neutral-100">Coming Soon</h5>*!/
                 /!*</div>*!/ */}
                    </li>

                    {/* LIST NOTIFICATION */}
                    <NotificationList />

                    <li>
                        <button
                            className="btn-link p-0 d-flex align-items-center text-neutral-100"
                            type="button"
                            id="dropdownMenuProfile"
                            data-bs-toggle="menu"
                            data-bs-placement="bottom-end"
                            aria-expanded="false">
                            <div className="thumbnail-wrapper circular d32">
                                <img
                                    src={
                                        __profile?.fullName
                                            ? defaultURLAvatarText(
                                                  __profile?.fullName,
                                              )
                                            : defaultAvatar
                                    }
                                    alt="Avatar"
                                />
                            </div>
                        </button>
                        <div
                            className="menu topbar-dropdown-menu"
                            aria-labelledby="dropdownMenuProfile">
                            <div className="menu-header">
                                Version {String(__APP_VERSION__)}
                            </div>
                            <Link
                                className="menu-item profile-item py-2"
                                to="#"
                                role="button"
                                onClick={() => {
                                    settingThemeMode(checkThemeMode())
                                    __actions.toggleDarkMode(isDarkMode())
                                }}>
                                {!isDarkMode() ? (
                                    <>
                                        <span className="me-2">
                                            <IconBase
                                                icon={Moon}
                                                variant="Bulk"
                                            />
                                        </span>
                                        Dark Mode
                                    </>
                                ) : (
                                    <>
                                        <span className="me-2">
                                            <IconBase
                                                icon={Sun1}
                                                variant="Bulk"
                                            />
                                        </span>
                                        Light Mode
                                    </>
                                )}
                            </Link>
                            <Link
                                className="menu-item profile-item py-2"
                                to="/">
                                <span className="me-2">
                                    <IconBase icon={Home3} variant="Bulk" />
                                </span>
                                Dashboard
                            </Link>
                            <Link
                                className="menu-item profile-item py-2"
                                to="#"
                                role="button"
                                onClick={() =>
                                    actionModal(MDGeneralServiceApp)
                                }>
                                <span className="me-2">
                                    <IconBase
                                        icon={IconSaxMenu}
                                        variant="Bulk"
                                    />
                                </span>
                                Service Menu
                            </Link>
                            <Link
                                className="menu-item profile-item py-2"
                                to="#"
                                role="button"
                                // disabled={isLoadingRefreshAccess}
                                onClick={_handleRefreshAccess}>
                                <span className="me-2">
                                    <IconBase icon={Refresh} variant="Bulk" />
                                </span>
                                Refresh Access
                                {isLoadingRefreshAccess ? (
                                    <span className="ms-auto">
                                        <LoadingSpinner />
                                    </span>
                                ) : null}
                            </Link>
                            <button
                                type="button"
                                className="menu-item profile-item py-2"
                                id="logout-btn"
                                onClick={() => _handleConfirmLogout()}>
                                <span className="me-2">
                                    <IconBase icon={Logout} variant="Bulk" />
                                </span>
                                Log Out
                            </button>
                        </div>
                    </li>
                </ul>
            </header>

            <ModalConfirmLogout
                configHandle={{
                    urlAPI: authLogout,
                }}
            />
        </>
    )
}

export default NavbarLayout
