import { FC } from 'react'
import RowForm from './RowForm'
import { RowFormProps } from './type/componentForm.type'

const GeneralRowForm: FC<RowFormProps> = ({
    children,
    label = '',
    isRequired = false,
    ...otherProps
}) => {
    return (
        <RowForm
            label={label}
            isRequired={isRequired}
            classNameColumnLabel="md:col-3 lg:col-3"
            classNameColumnChild="md:col-9"
            {...otherProps}>
            {children}
        </RowForm>
    )
}

export default GeneralRowForm
