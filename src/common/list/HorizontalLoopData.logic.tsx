import { FC } from 'react'
import { isEmpty } from 'lodash'
import HorizontalDataPreview from '@/component/general/HorizontalDataPreview'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { HorizontalLoopDataLogicProps } from './type/list.type'

const HorizontalLoopDataLogic: FC<HorizontalLoopDataLogicProps> = ({
    list = [],
    config = {},
    className = '',
    isLastMarginBottom = false,
}) => {
    const { titleColumn = 'md:col-3', contentColumn = 'md:col-8' } = config

    return (
        <div
            className={joinClassNameHelper(
                isLastMarginBottom ? 'wrap-last-child-mb-0' : '',
                className,
            )}>
            {list.map((vm = {}, index) => {
                if (!isEmpty(vm)) {
                    return (
                        <HorizontalDataPreview
                            key={index}
                            classNameTitleColumn={titleColumn}
                            classNameContentColumn={contentColumn}
                            {...vm}
                        />
                    )
                }

                return null
            })}
        </div>
    )
}

export default HorizontalLoopDataLogic
