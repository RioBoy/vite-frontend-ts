import { FC } from 'react'
import { isEmpty } from 'lodash'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { BadgeStatusProps } from './type/misc.type'

const BadgeStatus: FC<BadgeStatusProps> = ({
    data = {},
    keyName = 'id',
    listStyle = {},
    isTable = false,
    isRounded = true,
    className = '',
    children,
}) => {
    const statusStyle =
        listStyle[data[keyName]]?.statusStyle ||
        'bg-neutral-500 text-neutral-200'

    return (
        <>
            {data && data.name && data.id ? (
                <span
                    className={joinClassNameHelper(
                        'badge',
                        className,
                        statusStyle,
                        {
                            'fs-12': isTable,
                            'rounded-pill': isRounded,
                        },
                    )}>
                    {!isEmpty(children) ? children : data.name}
                </span>
            ) : (
                '-'
            )}
        </>
    )
}

export default BadgeStatus
