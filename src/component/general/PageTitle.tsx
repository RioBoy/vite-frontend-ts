import { FC } from 'react'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { PageTitleProps } from './type/general.type'

const PageTitle: FC<PageTitleProps> = ({ title = '', second = '' }) => (
    <>
        <h5
            className={joinClassNameHelper(
                'fw-500 text-neutral-100',
                second ? 'mb-2' : 'mb-0',
            )}>
            {title}
        </h5>
        {second ? <p className="mb-0 pb-1">{second}</p> : null}
    </>
)

export default PageTitle
