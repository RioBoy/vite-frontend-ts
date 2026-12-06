import joinClassNameHelper from '@/helper/base/joinClassName.helper'

export const FieldErrorMessage = ({ text = '', className = '' }) => {
    return (
        <div className={joinClassNameHelper('text-danger fs-12', className)}>
            {text}
        </div>
    )
}
