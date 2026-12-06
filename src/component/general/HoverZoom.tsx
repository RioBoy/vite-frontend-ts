import { FC } from 'react'
import { ZoomIn } from 'react-feather'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { HoverZoomProps } from './type/general.type'

const HoverZoom: FC<HoverZoomProps> = ({ className = '' }) => (
    <div
        className={joinClassNameHelper(
            'stretched-link z-99-important',
            className,
        )}>
        <div className="d-flex justify-content-center align-items-center h-50 w-50">
            <ZoomIn className="text-white-full" />
        </div>
    </div>
)

export default HoverZoom
