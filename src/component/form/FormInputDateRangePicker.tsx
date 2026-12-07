import { useId, FC, ChangeEvent } from 'react'
import { isEmpty, isFunction } from 'lodash'
import { X } from 'react-feather'
import { useHookContextForm } from '@/context/Form.context'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import useDatePickerHook from '@/hook/base/useDatePicker.hook'
import { FormInputDateRangePickerProps } from './type/componentForm.type'

// Dua Bootstrap 6 Datepicker yang terhubung: tanggal To tidak bisa sebelum From,
// dan From tidak bisa setelah To. Nilai dibaca dari `value[startName]` dan
// `value[endName]`, lalu dikirim per input (`startName` / `endName`).
const FormInputDateRangePicker: FC<FormInputDateRangePickerProps> = (props) => {
    const ctx = useHookContextForm()
    const defaultId = useId()

    const {
        id = '',
        idStartDate = '',
        idEndDate = '',

        name = '',
        startName = 'fromDate',
        endName = 'toDate',

        value = '',

        className = '',
        classNameInput = '',
        label = '',
        extraLabel = '',

        required = false,
        disabled = false,
        disabledStartDate = false,
        disabledEndDate = false,

        isShowClearBtnStartDate = true,
        isShowClearBtnEndDate = true,
        clearButton = false,

        autoComplete = 'off',
        placeholder = '20/05/2023',
        format = 'dd/mm/yyyy',
        readOnly = true,
        actions = {
            onChange: () => {},
        },
        config = {},
        other,
    } = props

    const idInput = id || 'text-daterangepicker-' + name + defaultId
    const idInputStart = idStartDate || startName + defaultId
    const idInputEnd = idEndDate || endName + defaultId

    const dataValue = (!isEmpty(ctx.__value) && ctx.__value[name]) || value
    const startValue = dataValue?.[startName] || ''
    const endValue = dataValue?.[endName] || ''

    const _handleChangeValue = (
        name: string,
        value: string,
        event?: Event | ChangeEvent<HTMLInputElement>,
    ) => {
        if (isFunction(ctx.__handleChange) && !isEmpty(ctx.__value)) {
            ctx.__handleChange(name, value)
        } else {
            actions?.onChange?.(name, value, event)
        }
    }

    const { __actionClear: __actionClearStart } = useDatePickerHook({
        id: idInputStart,
        value: startValue,
        format,
        config,
        maxDate: endValue,
        onChange: (value, event) => _handleChangeValue(startName, value, event),
    })

    const { __actionClear: __actionClearEnd } = useDatePickerHook({
        id: idInputEnd,
        value: endValue,
        format,
        config,
        minDate: startValue,
        onChange: (value, event) => _handleChangeValue(endName, value, event),
    })

    const _handleChangeStart = (event: ChangeEvent<HTMLInputElement>) => {
        _handleChangeValue(startName, event.target.value, event)
    }

    const _handleChangeEnd = (event: ChangeEvent<HTMLInputElement>) => {
        _handleChangeValue(endName, event.target.value, event)
    }

    return (
        <div className="wp-custom-datepicker">
            {label ? (
                <label className="form-label">
                    {label}
                    <span className="text-danger-200 fs-16">
                        {required ? '*' : ''}
                    </span>

                    {extraLabel ? (
                        <span className="fs-12 fw-400 text-danger-200">
                            {extraLabel}
                        </span>
                    ) : null}
                </label>
            ) : null}
            <div
                id={idInput}
                className={joinClassNameHelper(
                    'input-daterange row align-items-center',
                    className,
                )}>
                <div className="col pe-0">
                    <div className="wp-input-group-append">
                        {/* Tanpa `name`: Bootstrap mengganti input bernama dengan input hidden ISO */}
                        <input
                            id={idInputStart}
                            type="text"
                            value={startValue}
                            onChange={_handleChangeStart}
                            className={joinClassNameHelper(
                                'startDate form-control',
                                classNameInput,
                            )}
                            disabled={disabled || disabledStartDate}
                            autoComplete={autoComplete}
                            placeholder={placeholder}
                            readOnly={readOnly}
                            required={required}
                            {...other}
                        />

                        <button
                            className={joinClassNameHelper(
                                'custom-clear-btn bg-transparent border-0 text-danger-200 my-0 me-2',
                                clearButton &&
                                    startValue &&
                                    isShowClearBtnStartDate
                                    ? 'd-block'
                                    : 'd-none',
                            )}
                            type="button"
                            disabled={disabled || disabledStartDate}
                            onClick={__actionClearStart}>
                            <X size={14} strokeWidth={5} />
                        </button>
                    </div>
                </div>

                <div className="col-auto px-0">
                    <div className="input-group-addon">to</div>
                </div>

                <div className="col ps-0">
                    <div className="wp-input-group-append">
                        <input
                            id={idInputEnd}
                            type="text"
                            value={endValue}
                            onChange={_handleChangeEnd}
                            className={joinClassNameHelper(
                                'endDate form-control',
                                classNameInput,
                            )}
                            disabled={disabled || disabledEndDate}
                            autoComplete={autoComplete}
                            placeholder={placeholder}
                            readOnly={readOnly}
                            required={required}
                            {...other}
                        />

                        <button
                            className={joinClassNameHelper(
                                'custom-clear-btn bg-transparent border-0 text-danger-200 my-0 me-2',
                                clearButton && endValue && isShowClearBtnEndDate
                                    ? 'd-block'
                                    : 'd-none',
                            )}
                            type="button"
                            disabled={disabled || disabledEndDate}
                            onClick={__actionClearEnd}>
                            <X size={14} strokeWidth={5} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FormInputDateRangePicker
