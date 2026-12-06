import { FC, useEffect, useState } from 'react'
import PhoneInputModule from 'react-phone-input-2'
import cjsDefaultHelper from '@/helper/base/cjsDefault.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { useHookContextForm } from '@/context/Form.context'
import {
    FormInputPhoneNumberProps,
    InputPhoneNumberProps,
} from './type/componentForm.type'

const PhoneInput = cjsDefaultHelper(PhoneInputModule)

/**
 * See https://github.com/bl00mber/react-phone-input-2 for other props
 */
export const InputPhoneNumber: FC<InputPhoneNumberProps> = ({
    id = '',
    className = '',
    label = '',
    required = false,
    disabled = false,
    dialCode = '62',
    placeholder = '62 812 3456 7890',
    readOnly = false,
    name = '',
    value = '',
    prefix = ' ',
    inputProps = {},
    enableSearch = true,
    actions = {
        onChange: (value, dialCode) => {},
    },
    ...props
}) => {
    const idInput = id || 'text-input-' + name

    const [localState, setLocalState] = useState({
        dialCode: dialCode,
        value: value,
        valueWithDialCode: `+${dialCode}${value}`,
    })

    const _handleChange = (value, data) => {
        const dialCode = data?.dialCode || ''

        // Slice the dial code and phone number
        let valueWithoutDialCode = value.slice(dialCode.length)

        // Check is first char is 0
        if (/^0/.test(valueWithoutDialCode)) {
            valueWithoutDialCode = valueWithoutDialCode.slice(1)
        }

        setLocalState({
            dialCode: dialCode,
            value: valueWithoutDialCode,
            valueWithDialCode: `+${dialCode}${valueWithoutDialCode}`,
        })

        return actions.onChange(valueWithoutDialCode || '', dialCode)
    }

    useEffect(() => {
        setLocalState({
            dialCode: dialCode,
            value: value,
            valueWithDialCode: `+${dialCode}${value}`,
        })
    }, [value, dialCode])

    return (
        <>
            <div className={joinClassNameHelper('form-group', className)}>
                {label ? (
                    <label htmlFor={idInput} className="form-label">
                        {label}
                        <span className="text-danger-200 fs-16">
                            {required ? '*' : ''}
                        </span>
                    </label>
                ) : null}

                <PhoneInput
                    enableSearch={enableSearch}
                    placeholder={placeholder}
                    prefix={prefix}
                    searchPlaceholder="Search"
                    value={localState.valueWithDialCode}
                    onChange={_handleChange}
                    inputProps={{
                        id: idInput,
                        name: name,
                        disabled: disabled,
                        readOnly: readOnly,
                        required: required,
                        ...inputProps,
                    }}
                    {...props}
                />
            </div>
        </>
    )
}

/**
 * See https://github.com/bl00mber/react-phone-input-2 for other props
 */
export const FormInputPhoneNumber: FC<FormInputPhoneNumberProps> = ({
    name, // name of the input field
    nameDialCode, // name of the dial code field,
    updateDialCode = true, // update dial code field when update phone number
    value,
    ...props
}) => {
    const ctx = useHookContextForm()
    const _fieldName = name
    const _fieldValue = value ? value : ctx.__value?.[_fieldName]
    const _fieldDialCodeValue = ctx.__value?.[nameDialCode] || ''

    const _updateFieldValue = (value, dialCode) => {
        ctx.__handleChange(_fieldName, value)

        if (updateDialCode) {
            ctx.__handleChange(nameDialCode, dialCode)
        }
    }

    return (
        <>
            <InputPhoneNumber
                {...props}
                name={name}
                dialCode={_fieldDialCodeValue}
                value={_fieldValue}
                inputClass={joinClassNameHelper(props.inputClass)}
                actions={{
                    onChange: _updateFieldValue,
                }}
            />
        </>
    )
}

export default InputPhoneNumber
