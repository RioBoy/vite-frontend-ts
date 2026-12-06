import { FC } from 'react'
import { Link } from 'react-router-dom'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    HyperLinkProps,
    LocalHyperLinkProps,
} from './type/customDevComponent.type'

export const LocalHyperLink: FC<LocalHyperLinkProps> = ({
    url = '',
    className = '',
    children,
    isOpenNewTab = false,
}) => (
    <Link
        to={url}
        className={joinClassNameHelper(
            'cursor-pointer text-blue-300 text-underline',
            className,
        )}
        target={isOpenNewTab ? '_blank' : '_self'}
        onClick={(e) => e.stopPropagation()}>
        {children}
    </Link>
)

export const HyperLink: FC<HyperLinkProps> = ({
    url = '',
    className = '',
    children,
    isOpenNewTab = false,
    isOverrideUrl = false,
    actions = {
        click: () => {},
    },
}) => (
    <a
        href={url}
        className={joinClassNameHelper(
            'cursor-pointer text-blue-300 text-underline ',
            className,
        )}
        target={isOpenNewTab ? '_blank' : '_self'}
        rel="noopener noreferrer"
        onClick={(e) => {
            e.stopPropagation()

            if (isOverrideUrl) {
                e.preventDefault()
                actions.click(e)
            }
        }}>
        {children}
    </a>
)
