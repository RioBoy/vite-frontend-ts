import { useEffect, useId, FC, useRef } from 'react'
import { isEmpty, isFunction } from 'lodash'
import { X } from 'react-feather'
import { useHookContextForm } from '@/context/Form.context'
import { eventChange } from '@/helper/actionEvent.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    BaseDatePickerOption,
    FormInputDateRangePickerProps,
} from './type/componentForm.type'

const FormInputDateRangePicker: FC<FormInputDateRangePickerProps> = (props) => {
    const dateRangePickerRef = useRef<any>(null)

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

    const idInput = id || 'text-daterangepicker-' + (name || '') + defaultId
    const idClearFromDate =
        idStartDate + 'clear-btn' || 'custom-clear-btn-fromDate'
    const idClearToDate = idEndDate + 'clear-btn' || 'custom-clear-btn-toDate'

    const dataValue = (!isEmpty(ctx.__value) && ctx.__value[name]) || value

    const _handleChange = (event) => {
        const { name, value } = eventChange(event)

        isFunction(ctx.__handleChange) && !isEmpty(ctx.__value)
            ? ctx.__handleChange(name, value)
            : actions.onChange(name, value, event)
    }

    const _configDateRangePicker = (
        element: null | any = null,
        DateRangePicker: object | any = {},
    ) => {
        const baseConfig: BaseDatePickerOption = {
            clearButton: false,
            buttonClass: 'btn',
            format: format,
            autohide: true,
            prevArrow: '‹',
            nextArrow: '›',
        }

        return new DateRangePicker(element, {
            ...baseConfig,
            ...config,
            // ... other config options
        })
    }

    useEffect(() => {
        import('vanillajs-datepicker').then((module) => {
            const { DateRangePicker } = module.default || module

            // clear button
            const elem = document.getElementById(idInput)
            const customClearBtnFromDate =
                document.getElementById(idClearFromDate)
            const customClearBtnToDate = document.getElementById(idClearToDate)

            if (!elem) return

            if (!dateRangePickerRef.current) {
                dateRangePickerRef.current = _configDateRangePicker(
                    elem,
                    DateRangePicker,
                )

                elem.addEventListener('changeDate', (e) => {
                    _handleChange(e || '')
                })

                // clear button
                customClearBtnFromDate?.addEventListener('click', (e) => {
                    dateRangePickerRef.current.setDates({ clear: true })
                })

                customClearBtnToDate?.addEventListener('click', (e) => {
                    dateRangePickerRef.current.setDates(
                        { clear: false },
                        { clear: true },
                    )
                })
            }
        })
    }, [])

    // Kalender membaca ulang nilai input saat From/To diubah dari kode,
    // supaya tampilan bulan mengikuti nilai terbaru
    useEffect(() => {
        if (!dateRangePickerRef.current) return

        dateRangePickerRef.current.datepickers?.forEach((datepicker) =>
            datepicker.update(),
        )
    }, [dataValue.fromDate, dataValue.toDate])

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
                        <input
                            id={idStartDate || startName}
                            type="text"
                            value={dataValue.fromDate}
                            name={startName}
                            onChange={(e) => _handleChange(e)}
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
                            id={idClearFromDate}
                            className={joinClassNameHelper(
                                'custom-clear-btn bg-transparent border-0 text-danger-200 my-0 me-2',
                                clearButton &&
                                    dataValue.fromDate &&
                                    isShowClearBtnStartDate
                                    ? 'd-block'
                                    : 'd-none',
                            )}
                            type="button"
                            disabled={disabled || disabledStartDate}>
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
                            id={idEndDate || endName}
                            type="text"
                            value={dataValue.toDate}
                            name={endName}
                            onChange={(e) => _handleChange(e)}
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
                            id={idClearToDate}
                            className={joinClassNameHelper(
                                'custom-clear-btn bg-transparent border-0 text-danger-200 my-0 me-2',
                                clearButton &&
                                    dataValue.toDate &&
                                    isShowClearBtnEndDate
                                    ? 'd-block'
                                    : 'd-none',
                            )}
                            type="button"
                            disabled={disabled || disabledEndDate}>
                            <X size={14} strokeWidth={5} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FormInputDateRangePicker
