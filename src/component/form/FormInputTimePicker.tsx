import { useEffect, useId, FC, ChangeEvent } from 'react'
import { isEmpty, isFunction } from 'lodash'
import flatpickr from 'flatpickr'
import { useHookContextForm } from '@/context/Form.context'
import { eventChange } from '@/helper/actionEvent.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    BaseTimePickerOptions,
    FormInputTimePickerProps,
} from './type/componentForm.type'

const FormInputTimePicker: FC<FormInputTimePickerProps> = (props) => {
    const ctx = useHookContextForm()
    const defaultId = useId()

    const {
        id = '',
        className = '',
        classNameInput = '',
        label = '',
        required = false,
        disabled = false,
        autoComplete = 'off',
        placeholder = '00:00',
        format = 'H:i',
        readOnly = true,
        actions = {
            onChange: () => {},
        },
        config,
        other,

        isTimeRange = false,
        isResetValue = true,
    } = props

    const idInput = id || 'text-timepicker-' + (props.name || '') + defaultId

    const dataValue =
        (!isEmpty(ctx.__value) && ctx.__value[props.name]) || props.value || ''

    const _handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = eventChange(event)

        isFunction(ctx.__handleChange) && !isEmpty(ctx.__value)
            ? ctx.__handleChange(name, value)
            : actions.onChange(name, value, event)
    }

    const _configTimePicker = (element = null) => {
        const baseConfig: BaseTimePickerOptions = {
            enableTime: true,
            altFormat: format,
            altInput: true,
            allowInput: true,
            noCalendar: true,
            dateFormat: format,
            time_24hr: true,
            static: true,
            onReady: _handleClearBtn,
        }

        return flatpickr(element, {
            ...baseConfig,
            ...config,
        })
    }

    const _handleClearBtn = (
        dateObj: object | any,
        dateStr: string | any,
        instance: any,
    ) => {
        const container = instance.calendarContainer

        if (container.querySelector('.btn-flatpickr-clear') === null) {
            const clearButton = document.createElement('div')
            clearButton.classList.add(
                'btn-flatpickr-clear',
                'btn',
                'btn-sm',
                'bg-gray-400',
                'd-block',
                'm-2',
            )
            clearButton.textContent = 'Clear'

            clearButton.addEventListener('click', function () {
                instance.clear()
                instance.close()
            })

            container.appendChild(clearButton)
        }
    }

    // Input asli ditulis `type="hidden"`: flatpickr (altInput) menampilkan input
    // sendiri, dan React 19 menulis ulang `type` setiap render, sehingga input
    // `type="text"` akan muncul lagi sebagai input kedua.
    useEffect(() => {
        const modals = document.querySelectorAll('dialog.dialog')
        const elem = document.getElementById(idInput)
        const timePicker = _configTimePicker(elem)

        elem.addEventListener(
            'change',
            (e: ChangeEvent<HTMLInputElement> | any) => {
                _handleChange(e || {})
            },
        )

        // Handle in modal
        if (modals.length && isResetValue) {
            modals?.forEach((modal) => {
                modal?.addEventListener('shown.bs.dialog', () => {
                    timePicker.setDate(timePicker.input.value || '', true)
                })

                modal?.addEventListener('hidden.bs.dialog', () => {
                    timePicker.clear()
                })
            })
        }
    }, [])

    return (
        <>
            {!isTimeRange ? (
                <div className="wp-custom-timepicker">
                    <div
                        className={joinClassNameHelper(
                            'form-group',
                            className,
                        )}>
                        {label ? (
                            <label htmlFor={idInput} className="form-label">
                                {label}
                                <span className="text-danger-200 fs-16">
                                    {required ? '*' : ''}
                                </span>
                            </label>
                        ) : null}

                        <input
                            id={idInput}
                            type="hidden"
                            value={dataValue}
                            name={props.name}
                            onChange={(e) => _handleChange(e)}
                            className={joinClassNameHelper(
                                'form-control',
                                classNameInput,
                            )}
                            disabled={disabled}
                            autoComplete={autoComplete}
                            placeholder={placeholder}
                            readOnly={readOnly}
                            required={required}
                            {...other}
                        />
                    </div>
                </div>
            ) : (
                <input
                    id={idInput}
                    type="hidden"
                    value={dataValue}
                    name={props.name}
                    onChange={(e) => _handleChange(e)}
                    className={joinClassNameHelper(
                        'form-control',
                        classNameInput,
                    )}
                    disabled={disabled}
                    autoComplete={autoComplete}
                    placeholder={placeholder}
                    readOnly={readOnly}
                    required={required}
                    {...other}
                />
            )}
        </>
    )
}

export default FormInputTimePicker
