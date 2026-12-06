import joinClassNameHelper from '@/helper/base/joinClassName.helper'

export const FieldValidMessage = ({ text = '', className = '' }) => {
    return (
        <div
            className={joinClassNameHelper(
                'text-success-100 fs-12',
                className,
            )}>
            {text}
        </div>
    )
}
