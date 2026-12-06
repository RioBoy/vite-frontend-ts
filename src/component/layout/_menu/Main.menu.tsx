import { FC, useLayoutEffect, useState } from 'react'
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

const _configParamSubMenu = (name: string, to?: string) => ({ name, to })

const MainMenu: FC<mainMenuProps> = ({ idDataBsParent = '#sidebarMenu' }) => {
    const location = useLocation()
    const currentPath = useLocation().pathname

    const { __permissions } = useGlobalPrivateContext()

    const [pathNow, setPathNow] = useState<string>('')

    const _handleExpanded = (parentPath: string, passPathNow: string) => {
        return passPathNow.includes(parentPath) ? 'true' : 'false'
    }

    const _handleCheckPathInclude = (passPath: string) => {
        return pathNow.includes(passPath)
    }

    const _handleTogglePath = (
        passPath: string,
        isDropdown: boolean = false,
    ) => {
        setPathNow((prevState) =>
            isDropdown
                ? prevState.includes(passPath)
                    ? passPath
                    : ''
                : passPath !== prevState
                ? passPath
                : '',
        )
    }

    const LinkMenu: FC<linkMenuProps> = ({
        name,
        to = '#',
        icon = <></>,
        isPathActive = false,
    }) => {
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
                }}
                onClick={() => _handleTogglePath(to)}>
                <span className="menu-icon">{icon}</span>
                <span className="menu-title">{name}</span>
            </NavLink>
        )
    }

    const LinkSubMenu: FC<linkSubMenuProps> = ({ name, to = '#' }) => (
        <NavLink
            to={to}
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={() => _handleTogglePath(to)}>
            <span className="menu-bullet" />
            <span className="menu-title">{name}</span>
        </NavLink>
    )

    const LinkMenuDropdown: FC<menuDropdownProps> = ({
        name,
        to = '#',
        icon = <></>,
        children,
        idControl = '',
        subMenus = [],
    }) => (
        <>
            <NavLink
                to={to}
                data-bs-target={'#group-menu-' + idControl}
                data-bs-toggle="collapse"
                aria-expanded={_handleExpanded(to, pathNow)}
                aria-controls={'group-menu-' + idControl}>
                <span className="menu-icon">{icon}</span>
                <span className="menu-title">{name}</span>
                <span className="menu-arrow" />
            </NavLink>
            <ul
                className={joinClassNameHelper(
                    'sub-menu accordion-collapse collapse',
                    {
                        show: _handleCheckPathInclude(to),
                    },
                )}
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

    const MenuSection: FC<labelSectionProps> = ({ name }) => (
        <>
            <li className="label-menu pt-4">{name}</li>
        </>
    )

    useLayoutEffect(() => {
        setPathNow(currentPath)
    }, [])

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
