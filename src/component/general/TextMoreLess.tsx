import { FC, MouseEvent, useState } from 'react'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { TextMoreLessProps } from './type/general.type'

const TextMoreLess: FC<TextMoreLessProps> = ({
    text,
    maxLength = 100,
    className = '',
    isUseDefaultMarginBottom = false,
}) => {
    const [expanded, setExpanded] = useState(false)

    const _handleToggle = (e: MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setExpanded((prev) => !prev)
    }

    const isLong = text.length > maxLength
    const displayedText = expanded
        ? text
        : text.slice(0, maxLength) + (isLong ? '...' : '')

    return (
        <p
            className={joinClassNameHelper(
                'fs-13 text-neutral-300',
                className,
                {
                    'mb-2': isUseDefaultMarginBottom,
                },
            )}>
            {displayedText}

            {isLong ? (
                <span
                    onClick={_handleToggle}
                    className="text-primary cursor-pointer ms-1">
                    {expanded ? 'Show less' : 'Show more'}
                </span>
            ) : null}
        </p>
    )
}

export default TextMoreLess
