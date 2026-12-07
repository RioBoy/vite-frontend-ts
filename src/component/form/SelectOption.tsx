import { FC } from 'react'
import Select from 'react-select'
import CreatableSelect from 'react-select/creatable'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { SelectOptionProps } from '@/type/form.type'

const SelectOption: FC<SelectOptionProps> = (props) => {
    const {
        id = '',
        name = '',
        className = '',
        label = '',
        required = false,
        value = '',
        disabled = false,
        onChange = () => {},
        placeholder = '',
        options = [],
        isClearable = false,
        isMulti = false,
        otherConfigStyles = {},
        others,
        isCreatable = false,
    } = props

    const myId = id || 'select-option-search-' + name
    const colourStyles = {
        // Warna lewat token --gx-* agar ikut dark mode: style react-select
        // (emotion) berada di luar cascade layer, jadi tidak bisa ditimpa SCSS.
        control: (styles, { isFocused, isDisabled }) => {
            return {
                ...styles,
                backgroundColor: isDisabled
                    ? 'var(--gx-gray-100)'
                    : 'var(--gx-white-mood-theme)',
                borderColor: !isFocused
                    ? 'var(--gx-input-border-color)'
                    : 'var(--gx-input-border-color)',
                borderWidth: '1px',
                boxShadow: !isFocused ? '' : '0 0 0 1px var(--gx-body-color)',
                ':hover': {
                    borderColor: !isFocused
                        ? 'var(--gx-tint-300)'
                        : 'var(--gx-input-border-color)',
                    borderWidth: '1px',
                },
                borderRadius: '8px',
            }
        },
        option: (styles, { isFocused }) => {
            return {
                ...styles,
                backgroundColor: isFocused
                    ? 'var(--gx-tint-300)'
                    : 'var(--gx-white-mood-theme)',
                color: isFocused
                    ? 'var(--gx-black-100)'
                    : 'var(--gx-neutral-100)',

                ':hover': {
                    backgroundColor: 'var(--gx-tint-300)',
                    color: 'var(--gx-black-100)',
                },
            }
        },
        singleValue: (styles, { data }) => {
            return {
                ...styles,
                color: 'var(--gx-neutral-200)',
            }
        },
        input: (styles) => {
            return {
                ...styles,
                color: 'var(--gx-neutral-200)',
            }
        },
        placeholder: (styles) => ({
            ...styles,
            color: 'var(--gx-neutral-400)',
        }),
        multiValue: (styles) => ({
            ...styles,
            backgroundColor: 'var(--gx-base-border-mood-theme)',
        }),
        multiValueLabel: (styles) => ({
            ...styles,
            color: 'var(--gx-neutral-200)',
        }),
        indicatorSeparator: (styles) => ({
            ...styles,
            backgroundColor: 'var(--gx-input-border-color)',
        }),
        menu: (baseStyles, state) => ({
            ...baseStyles,
            backgroundColor: 'var(--gx-white-mood-theme)',
            borderRadius: '8px',
            zIndex: '1055',
        }),
        ...otherConfigStyles,
    }

    return (
        <div className={joinClassNameHelper('form-group', className)}>
            {label ? (
                <label htmlFor={myId} className="form-label">
                    {label}
                    <span className="text-danger-200 fs-16">
                        {required ? '*' : ''}
                    </span>
                </label>
            ) : null}

            {isCreatable ? (
                <CreatableSelect
                    id={myId}
                    name={name || 'react-select'}
                    placeholder={placeholder || 'e.g: Example'}
                    value={value}
                    onChange={onChange}
                    required={required}
                    isDisabled={disabled}
                    options={options}
                    isMulti={isMulti}
                    classNamePrefix="slc-gx"
                    styles={colourStyles}
                    isClearable={isClearable}
                    {...others}
                />
            ) : (
                <Select
                    id={myId}
                    name={name || 'react-select'}
                    placeholder={placeholder || 'e.g: Example'}
                    value={value}
                    onChange={onChange}
                    required={required}
                    isDisabled={disabled}
                    options={options}
                    isMulti={isMulti}
                    classNamePrefix="slc-gx"
                    styles={colourStyles}
                    isClearable={isClearable}
                    {...others}
                />
            )}
        </div>
    )
}

export default SelectOption
