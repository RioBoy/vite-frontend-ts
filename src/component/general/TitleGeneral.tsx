import { FC } from 'react'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { ContentTitleProps, TabTitleProps } from './type/general.type'

export const TabTitle: FC<TabTitleProps> = ({ title = '', className = '' }) => (
    <h5
        className={joinClassNameHelper(
            'fw-500 fs-16 text-neutral-100 mb-3',
            className,
        )}>
        {title}
    </h5>
)

export const ContentTitle: FC<ContentTitleProps> = ({
    className = '',
    id,
    children,
}) => (
    <h2 className={joinClassNameHelper('h3 fw-600', className)} id={id}>
        {children}
    </h2>
)
