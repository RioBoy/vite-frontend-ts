import { FC } from 'react'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { CardProps } from './type/card.type'

const Card: FC<CardProps> = ({
    children,
    title = '',
    className = '',
    classNameHeader = '',
    classNameTitle = '',
    isUseDefaultMarginTitle = true,
    classNameBody = '',
}) => {
    return (
        <div className={joinClassNameHelper('card border-0', className)}>
            {title ? (
                <div
                    className={joinClassNameHelper(
                        'card-header border-0 bg-white',
                        classNameHeader,
                    )}>
                    <div
                        className={joinClassNameHelper(
                            'card-title',
                            classNameTitle,
                            {
                                'my-2': isUseDefaultMarginTitle,
                            },
                        )}>
                        <div className="fw-500 fs-18 text-blackP text-neutral-100 mb-0">
                            {title}
                        </div>
                    </div>
                </div>
            ) : null}
            <div className={joinClassNameHelper('card-body', classNameBody)}>
                {children}
            </div>
        </div>
    )
}

export default Card
