import { FC } from 'react'
import { MoreHorizontal } from 'react-feather'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    DropdownBtnPrimaryProps,
    MenuIconDropDownProps,
} from './type/general.type'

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
    <div className={joinClassNameHelper('dropdown', className)}>
        <button
            className={joinClassNameHelper(
                'btn dropdown-toggle',
                isOutline ? 'btn-outline-primary' : 'btn-primary',
                classNameBtn,
                isIcon && 'd-flex align-items-center',
            )}
            disabled={disabled}
            type={type}
            data-bs-toggle="dropdown"
            aria-expanded="false"
            onClick={handle}>
            {title}
            {isIcon ? icon : null}
        </button>

        <ul
            className={joinClassNameHelper(
                'dropdown-menu',
                classNameDropdownMenu,
            )}>
            {children}
        </ul>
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
    <div className={joinClassNameHelper('dropdown', className)}>
        <button
            className={joinClassNameHelper(
                'btn dropdown-toggle',
                isOutline ? 'btn-outline-neutral-300' : 'btn-neutral-300',
                classNameBtn,
                isIcon && 'd-flex align-items-center',
            )}
            disabled={disabled}
            type={type || 'button'}
            data-bs-toggle="dropdown"
            aria-expanded="false"
            onClick={handle}>
            {title}
            {isIcon ? icon : null}
        </button>

        <ul
            className={joinClassNameHelper(
                'dropdown-menu',
                classNameDropdownMenu,
            )}>
            {children}
        </ul>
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
        <div
            className={joinClassNameHelper(
                'dropdown dropdown-action',
                className,
            )}>
            <a
                className={joinClassNameHelper(
                    'dropdown-toggle',
                    classNameDropdownToggle,
                )}
                href="#"
                role="button"
                id={myId}
                data-bs-toggle="dropdown"
                aria-expanded="false"
                onClick={(e) => e.stopPropagation()}>
                <MoreHorizontal size={18} />
            </a>

            <div
                className={joinClassNameHelper(
                    'dropdown-menu dropdown-menu-right',
                    classNameDropdownMenu,
                )}
                aria-labelledby={myId}>
                {children}
            </div>
        </div>
    )
}
