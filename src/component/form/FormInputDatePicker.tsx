import { useId, FC, ChangeEvent } from 'react'
import { isEmpty, isFunction } from 'lodash'
import { X } from 'react-feather'
import { useHookContextForm } from '@/context/Form.context'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import useDatePickerHook from '@/hook/base/useDatePicker.hook'
import { FormInputDatePickerProps } from './type/componentForm.type'

// Kalender: Bootstrap 6 Datepicker (lihat `useDatePickerHook`).
// Nilai yang dikirim ke form berupa teks sesuai `format` (default `dd/mm/yyyy`).
const FormInputDatePicker: FC<FormInputDatePickerProps> = (props) => {
    const ctx = useHookContextForm()
    const defaultId = useId()

    const {
        id = '',
        idClearBtn = 'custom-clear-btn',
        name = '',
        className = '',
        classNameInput = '',
        label = '',
        required = false,
        disabled = false,
        clearButton = true,
        autoComplete = 'off',
        placeholder = '20/05/2023',
        format = 'dd/mm/yyyy',
        readOnly = true,
        actions = {
            onChange: () => {},
        },
        config = {},
        index = 0,
        other,
        isResetValue = true,

        isManualClearDate = false,
        isApplyNewConfig = true,

        nameOfChange = '__handleChange',
        isUseHook = true,
    } = props

    const idInput = id || 'text-datepicker-' + name + defaultId
    const idBtnClear = idClearBtn + defaultId

    const dataValue =
        (!isEmpty(ctx.__value) && ctx.__value[name]) || props?.value || ''

    const _handleChangeValue = (
        value: string,
        event?: Event | ChangeEvent<HTMLInputElement>,
    ) => {
        if (!isEmpty(ctx.__value) && isUseHook) {
            if (nameOfChange && isFunction(ctx.__actions[nameOfChange])) {
                ctx.__actions[nameOfChange](name, value)
            } else {
                ctx.__handleChange(name, value)
            }
        } else {
            actions?.onChange?.(name, value, event)
        }
    }

    const { __actionClear } = useDatePickerHook({
        id: idInput,
        value: dataValue,
        format,
        config,
        index,
        isResetValue,
        isApplyNewConfig,
        isManualClearDate,
        onChange: _handleChangeValue,
    })

    const _handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        _handleChangeValue(event.target.value, event)
    }

    return (
        <div className="wp-custom-datepicker">
            <div className={joinClassNameHelper('form-group', className)}>
                {label ? (
                    <label htmlFor={idInput} className="form-label">
                        {label}
                        <span className="text-danger-200 fs-16">
                            {required ? '*' : ''}
                        </span>
                    </label>
                ) : null}

                <div className="wp-input-group-append">
                    {required ? (
                        <input
                            value={dataValue}
                            onChange={_handleChange}
                            required={required}
                            tabIndex={-1}
                            className="input-datepicker-ref"
                        />
                    ) : null}

                    {/* Tanpa `name`: Bootstrap mengganti input bernama dengan input hidden ISO */}
                    <input
                        id={idInput}
                        type="text"
                        value={dataValue}
                        onChange={_handleChange}
                        className={joinClassNameHelper(
                            'form-control',
                            classNameInput,
                            required ? 'focus-required' : '',
                        )}
                        disabled={disabled}
                        autoComplete={autoComplete}
                        placeholder={placeholder}
                        readOnly={readOnly}
                        {...other}
                    />

                    <button
                        id={idBtnClear}
                        className={joinClassNameHelper(
                            'custom-clear-btn bg-transparent border-0 text-danger-200 my-0 me-2',
                            clearButton && dataValue ? 'd-block' : 'd-none',
                        )}
                        type="button"
                        disabled={disabled}
                        onClick={__actionClear}>
                        <X size={14} strokeWidth={5} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default FormInputDatePicker
