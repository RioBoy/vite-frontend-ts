import { FC } from 'react'
import { MoreHorizontal } from 'react-feather'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    DropdownBtnPrimaryProps,
    MenuIconDropDownProps,
} from './type/general.type'

// Bootstrap 6 Menu: toggle `data-bs-toggle="menu"` + `.menu` berisi `.menu-item`.
export const DropdownBtnPrimary: FC<DropdownBtnPrimaryProps> = ({
    isOutline = false,
    classNameBtn = '',
    className = '',
    classNameDropdownMenu = '',
    isIcon = false,
    disabled = false,
    type = 'button',
    handle = () => {},
    title = '',
    icon,
    children,
}) => (
    <div className={className}>
        <button
            className={joinClassNameHelper(
                'btn',
                isOutline
                    ? 'btn-outline theme-primary'
                    : 'btn-solid theme-primary',
                classNameBtn,
                isIcon && 'd-flex align-items-center',
            )}
            disabled={disabled}
            type={type}
            data-bs-toggle="menu"
            aria-expanded="false"
            onClick={handle}>
            {title}
            {isIcon ? icon : null}
        </button>

        <div className={joinClassNameHelper('menu', classNameDropdownMenu)}>
            {children}
        </div>
    </div>
)

export const DropdownBtnInfo: FC<DropdownBtnPrimaryProps> = ({
    isOutline = false,
    classNameBtn = '',
    className = '',
    classNameDropdownMenu = '',
    isIcon = false,
    disabled = false,
    type = 'button',
    handle = () => {},
    title = '',
    icon,
    children,
}) => (
    <div className={className}>
        <button
            className={joinClassNameHelper(
                'btn',
                isOutline
                    ? 'btn-outline theme-secondary'
                    : 'btn-solid theme-secondary',
                classNameBtn,
                isIcon && 'd-flex align-items-center',
            )}
            disabled={disabled}
            type={type || 'button'}
            data-bs-toggle="menu"
            aria-expanded="false"
            onClick={handle}>
            {title}
            {isIcon ? icon : null}
        </button>

        <div className={joinClassNameHelper('menu', classNameDropdownMenu)}>
            {children}
        </div>
    </div>
)

export const MenuIconDropDown: FC<MenuIconDropDownProps> = ({
    id = '',
    className = '',
    classNameDropdownToggle = '',
    classNameDropdownMenu = '',
    children = null,
}) => {
    const myId = id || 'drop-action'

    return (
        <div className={joinClassNameHelper('dropdown-action', className)}>
            <a
                className={classNameDropdownToggle}
                href="#"
                role="button"
                id={myId}
                data-bs-toggle="menu"
                data-bs-placement="bottom-end"
                aria-expanded="false"
                onClick={(e) => e.stopPropagation()}>
                <MoreHorizontal size={18} />
            </a>

            <div
                className={joinClassNameHelper('menu', classNameDropdownMenu)}
                aria-labelledby={myId}>
                {children}
            </div>
        </div>
    )
}
