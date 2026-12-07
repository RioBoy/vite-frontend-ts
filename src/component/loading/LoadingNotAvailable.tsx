import { FC } from 'react'
import LoadingSpinner from '@/component/loading/LoadingSpinner'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { LoadingNotAvailableProps } from './type/loading.type'

const LoadingNotAvailable: FC<LoadingNotAvailableProps> = ({
    title = 'Not Available',
    isLoading,
    className = '',
    isCard = true,
}) => {
    return (
        <div
            className={joinClassNameHelper('w-100 py-4', className, {
                'bg-white-mood-theme b-rad-5': isCard,
            })}>
            <div className="h5 fw-400 text-center mb-0 text-neutral-200">
                {isLoading ? (
                    <>
                        Please wait <LoadingSpinner />
                    </>
                ) : (
                    title
                )}
            </div>
        </div>
    )
}

export default LoadingNotAvailable
