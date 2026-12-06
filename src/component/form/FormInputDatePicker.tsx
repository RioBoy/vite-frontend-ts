import { useEffect, useId, FC, ChangeEvent, useRef } from 'react'
import { isEmpty, isFunction } from 'lodash'
import { X } from 'react-feather'
import { useHookContextForm } from '@/context/Form.context'
import { eventChange } from '@/helper/actionEvent.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    BaseDatePickerOption,
    FormInputDatePickerProps,
} from './type/componentForm.type'

const FormInputDatePicker: FC<FormInputDatePickerProps> = (props) => {
    const datepickerRef = useRef<any>(null)

    const ctx = useHookContextForm()
    const defaultId = useId()

    const {
        id = '',
        idClearBtn = 'custom-clear-btn',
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

    const idInput = id || 'text-datepicker-' + (props.name || '') + defaultId
    const idBtnClear = idClearBtn + defaultId

    const dataValue =
        (!isEmpty(ctx.__value) && ctx.__value[props.name]) || props?.value || ''

    const _handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = eventChange(event)

        if (!isEmpty(ctx.__value) && isUseHook) {
            if (nameOfChange && isFunction(ctx.__actions[nameOfChange])) {
                ctx.__actions[nameOfChange](name, value)
            } else {
                ctx.__handleChange(name, value)
            }
        } else {
            actions?.onChange(name, value, event)
        }
    }

    const _configDatePicker = (
        element = null,
        Datepicker: object | any = {},
    ) => {
        const baseConfig: BaseDatePickerOption = {
            clearButton: true,
            buttonClass: 'btn',
            format: format,
            autohide: true,
            prevArrow: '‹',
            nextArrow: '›',
        }

        return new Datepicker(element, {
            ...baseConfig,
            ...config,
            // ... other config options
        })
    }

    useEffect(() => {
        // Dynamic import
        import('vanillajs-datepicker').then((module) => {
            const { Datepicker } = module.default || module

            const modals = document.querySelectorAll('dialog.dialog')
            const elem = document.getElementById(idInput)
            const customClearBtn = document.getElementById(idBtnClear)

            if (!elem) return

            if (!datepickerRef.current) {
                datepickerRef.current =
                    _configDatePicker(elem, Datepicker) || {}

                elem?.addEventListener(
                    'changeDate',
                    (e: ChangeEvent<HTMLInputElement> | any) => {
                        _handleChange(e || {})
                    },
                )

                customClearBtn?.addEventListener('click', (e) => {
                    datepickerRef.current.setDate({
                        clear: true,
                    })
                })

                // Handle in modal
                if (modals.length && isResetValue) {
                    modals?.forEach((modal) => {
                        modal?.addEventListener('shown.bs.dialog', () => {
                            datepickerRef.current.update()
                        })

                        modal?.addEventListener('hidden.bs.dialog', () => {
                            datepickerRef.current.setDate({
                                clear: true,
                            })
                        })
                    })
                }
            }
        })
    }, [index])

    // Apply new config: instance dibuat ulang (bukan setOptions) supaya
    // defaultViewDate, minDate, maxDate, dan datesDisabled baru langsung berlaku
    useEffect(() => {
        if (datepickerRef.current && !isEmpty(config) && isApplyNewConfig) {
            import('vanillajs-datepicker').then((module) => {
                const { Datepicker } = module.default || module
                const elem = document.getElementById(idInput)

                if (!elem) return

                datepickerRef.current.destroy()
                datepickerRef.current = _configDatePicker(elem, Datepicker)

                if (isManualClearDate) {
                    datepickerRef.current.setDate({
                        clear: true,
                    })
                }
            })
        }
    }, [
        config?.defaultViewDate,
        config?.minDate,
        config?.maxDate,
        config?.datesDisabled,
    ])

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
                            onChange={(e) => _handleChange(e)}
                            required={required}
                            className="input-datepicker-ref"
                        />
                    ) : null}

                    <input
                        id={idInput}
                        type="text"
                        value={dataValue}
                        name={props.name}
                        onChange={(e) => _handleChange(e)}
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
                        disabled={disabled}>
                        <X size={14} strokeWidth={5} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default FormInputDatePicker
