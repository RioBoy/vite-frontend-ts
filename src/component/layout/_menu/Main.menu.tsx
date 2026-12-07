import { FC } from 'react'
import { NavLink, useLocation } from 'react-router'
import { isEmpty, isNull } from 'lodash'
import { Home, VoiceCricle } from 'iconsax-react'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import dashboardPath from '@/path/dashboard.path'
import examplePath from '@/path/example.path'
import { useGlobalPrivateContext } from '@/context/GlobalPrivate.context'
import IconBase from '@/component/general/IconBase'
import {
    labelSectionProps,
    linkMenuProps,
    linkSubMenuProps,
    mainMenuProps,
    menuDropdownProps,
} from '../type/layout.type'

const ID_DATA_BS_PARENT = '#sidebarMenu'

const _configParamSubMenu = (name: string, to?: string) => ({ name, to })

// Komponen menu didefinisikan di level modul (bukan di dalam MainMenu).
// Status buka/aktif dibaca dari path yang sedang dibuka.
const LinkMenu: FC<linkMenuProps> = ({
    name,
    to = '#',
    icon = null,
    isPathActive = false,
}) => {
    const location = useLocation()
    const isCheckPathActive = location.pathname === to

    return (
        <NavLink
            to={to}
            className={({ isActive }) => {
                return isPathActive
                    ? isCheckPathActive
                        ? 'active'
                        : ''
                    : isActive
                    ? 'active'
                    : ''
            }}>
            <span className="menu-icon">{icon}</span>
            <span className="menu-title">{name}</span>
        </NavLink>
    )
}

const LinkSubMenu: FC<linkSubMenuProps> = ({ name, to = '#' }) => (
    <NavLink to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
        <span className="menu-bullet" />
        <span className="menu-title">{name}</span>
    </NavLink>
)

const LinkMenuDropdown: FC<menuDropdownProps> = ({
    name,
    to = '#',
    icon = null,
    children,
    idControl = '',
    subMenus = [],
    idDataBsParent = ID_DATA_BS_PARENT,
}) => {
    const location = useLocation()
    const isOpen = location.pathname.includes(to)

    return (
        <>
            <NavLink
                to={to}
                data-bs-target={'#group-menu-' + idControl}
                data-bs-toggle="collapse"
                aria-expanded={isOpen ? 'true' : 'false'}
                aria-controls={'group-menu-' + idControl}>
                <span className="menu-icon">{icon}</span>
                <span className="menu-title">{name}</span>
                <span className="menu-arrow" />
            </NavLink>
            <ul
                className={joinClassNameHelper('sub-menu collapse', {
                    show: isOpen,
                })}
                id={'group-menu-' + idControl}
                data-bs-parent={idDataBsParent}>
                {!isEmpty(subMenus)
                    ? subMenus.map((vm, idx) =>
                          !isNull(vm) ? (
                              <li key={idx}>
                                  <LinkSubMenu {...vm} />
                              </li>
                          ) : null,
                      )
                    : null}
                {children}
            </ul>
        </>
    )
}

const MenuSection: FC<labelSectionProps> = ({ name }) => (
    <li className="label-menu pt-4">{name}</li>
)

const MainMenu: FC<mainMenuProps> = ({
    idDataBsParent = ID_DATA_BS_PARENT,
}) => {
    const { __permissions } = useGlobalPrivateContext()

    return (
        <>
            <li className="">
                <LinkMenu
                    name="Dashboard"
                    icon={<IconBase icon={Home} variant="Bulk" />}
                    to={dashboardPath.main}
                />
            </li>

            <li className="submenu-dropdown">
                <LinkMenuDropdown
                    name="Example"
                    to={examplePath.main}
                    icon={<IconBase icon={VoiceCricle} variant="Bulk" />}
                    idControl="example"
                    idDataBsParent={idDataBsParent}
                    subMenus={[
                        _configParamSubMenu('Test', examplePath.test.main),
                        _configParamSubMenu(
                            'Nestable',
                            examplePath.nestable.main,
                        ),
                        _configParamSubMenu(
                            'Google Maps',
                            examplePath.googleMaps.main,
                        ),
                        _configParamSubMenu(
                            'OpenStreetMap',
                            examplePath.openStreetMap.main,
                        ),
                        _configParamSubMenu(
                            'Coverage Area (OSM)',
                            examplePath.coverageAreaOsm.main,
                        ),
                        _configParamSubMenu(
                            'Theme Preview',
                            examplePath.themePreview.main,
                        ),
                    ]}
                />
            </li>
        </>
    )
}

export default MainMenu
