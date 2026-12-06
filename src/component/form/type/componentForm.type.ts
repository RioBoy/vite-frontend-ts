import {
    ChangeEvent,
    InputHTMLAttributes,
    ReactNode,
    TextareaHTMLAttributes,
} from 'react'
import { PhoneInputProps } from 'react-phone-input-2'
import flatpickr from 'flatpickr'
import {
    DatepickerOptions,
    DateRangePickerOptions,
} from './vanillajsDatepicker.type'

// Form Checkbox
export interface FormCheckboxProps
    extends InputHTMLAttributes<HTMLInputElement> {
    id?: string
    label?: string | ReactNode
    isDefault?: boolean
    isCircle?: boolean
    classNameInput?: string
    classNameLabel?: string
    change?: (e: ChangeEvent<HTMLInputElement>) => void
    other?: object
}

export type FormCheckboxMultiProps<T> = Omit<FormCheckboxProps, 'value'> & {
    classNameColumn?: string
    keyValue?: string
    keyLabel?: string

    dataObject?: T
    value: string[]

    withCard?: boolean
    classNameCard?: string

    isArrayData?: boolean

    actions: {
        change: (e: ChangeEvent<HTMLInputElement>) => void
    }
}

// Form Input Date
type BaseDatePickerOptionKeys =
    | 'clearButton'
    | 'buttonClass'
    | 'format'
    | 'autohide'
    | 'prevArrow'
    | 'nextArrow'

export type BaseDatePickerOption = Pick<
    DatepickerOptions,
    BaseDatePickerOptionKeys
>

export interface FormInputDatePickerProps
    extends InputHTMLAttributes<HTMLInputElement> {
    idClearBtn?: string
    label?: string
    classNameInput?: string
    clearButton?: boolean
    format?: string
    actions?: {
        onChange?: (
            name: string,
            value: any,
            e: ChangeEvent<HTMLInputElement>,
        ) => void
    }
    config?: Omit<DatepickerOptions, BaseDatePickerOptionKeys>
    index?: number | string | any
    other?: object
    isResetValue?: boolean

    isManualClearDate?: boolean
    isApplyNewConfig?: boolean

    nameOfChange?: string
    isUseHook?: boolean
}

// Form Date Range
export interface FormInputDateRangePickerProps {
    id?: string
    idStartDate?: string
    idEndDate?: string
    name?: string
    startName?: string
    endName?: string
    value?: any
    className?: string
    classNameInput?: string
    label?: string | ReactNode
    extraLabel?: string
    required?: boolean
    disabled?: boolean
    disabledStartDate?: boolean
    disabledEndDate?: boolean
    isShowClearBtnStartDate?: boolean
    isShowClearBtnEndDate?: boolean
    clearButton?: boolean
    readOnly?: boolean
    autoComplete?: string
    placeholder?: string
    format?: string
    actions?: {
        onChange: (
            name: string,
            value: any,
            e: ChangeEvent<HTMLInputElement>,
        ) => void
    }
    config?: Omit<DateRangePickerOptions, BaseDatePickerOptionKeys>
    other?: object
}

// Form Input Time
type FlatpickrOptions = Parameters<typeof flatpickr>[1]

type BaseTimePickerOptionKeys =
    | 'enableTime'
    | 'altFormat'
    | 'altInput'
    | 'allowInput'
    | 'noCalendar'
    | 'dateFormat'
    | 'time_24hr'
    | 'static'
    | 'onReady'

export type BaseTimePickerOptions = Pick<
    FlatpickrOptions,
    BaseTimePickerOptionKeys
>

export interface FormInputTimePickerProps
    extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    format?: string
    classNameInput?: string
    actions?: {
        onChange: (
            name: string,
            value: unknown,
            event: ChangeEvent<HTMLInputElement>,
        ) => void
    }
    config?: Omit<FlatpickrOptions, BaseTimePickerOptionKeys>
    other?: Record<string, unknown>
    isTimeRange: boolean
    isResetValue?: boolean
}

// Form Input
export interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
    id?: string
    name: string
    label?: string | ReactNode
    required?: boolean
    className?: string
    classNameInput?: string
    icon?: ReactNode
    classNameIcon?: string
    handleIcon?: () => void
    isNumberOnly?: boolean
    isCheckMinInput?: boolean
    isCheckMaxInput?: boolean
    actions?:
        | object
        | any
        | {
              onChange?: (
                  name: string,
                  value: any,
                  e: ChangeEvent<HTMLInputElement>,
              ) => void
          }
    other?: object | any
}

export interface FormInputCurrencyProps extends FormInputProps {
    isUseHook?: boolean
    nameOfChange?: string
    isAllowNegative?: boolean
}

export interface FormInputPasswordProps
    extends InputHTMLAttributes<HTMLInputElement> {
    id?: string
    name?: string
    label?: string
    required?: boolean
    readOnly?: boolean
    className?: string
    classNameInput?: string
    actions?:
        | object
        | any
        | {
              onChange?: (
                  name: string,
                  value: any,
                  e: React.ChangeEvent<HTMLInputElement>,
              ) => void
          }
}

// Form Radio Button
interface CheckBox {
    defaultValue: any
    label: string
    [key: string]: any
}

export interface FormRadioButtonProps
    extends InputHTMLAttributes<HTMLInputElement> {
    id?: string
    className?: string
    classNameRadio?: string
    label?: string | ReactNode
    required?: boolean
    disabled?: boolean
    readOnly?: boolean
    actions?: {
        onChange?: (
            name: string,
            value: any,
            e?: ChangeEvent<HTMLInputElement>,
        ) => void
    }
    nameOfChange?: string
    isUseHook?: boolean
    name: string
    value?: any
    defaultValue?: any
    aliasName?: string
}

export interface FormRadioButtonMultiProps {
    id?: string
    name: string
    checkBoxs?: CheckBox[]
    required?: boolean | any
    disabled?: boolean | any
    readOnly?: boolean
    actions?:
        | object
        | any
        | {
              onChange?: (
                  name: string,
                  value: any,
                  e: ChangeEvent<HTMLInputElement>,
              ) => void
          }
    isUseHook?: boolean
    className?: string
    classNameRow?: string
    classNameFormCheck?: string
    label?: string | ReactNode
    value?: any
    aliasName?: string
    nameOfChange?: string
}

// Form Select Option
export interface FormSelectOptionProps
    extends InputHTMLAttributes<HTMLSelectElement> {
    name: string
    value?: any
    id?: string
    label?: string
    className?: string
    classNameSelect?: string
    disabled?: boolean
    required?: boolean
    children: ReactNode
    actions?:
        | object
        | any
        | {
              onChange?: (
                  name: string,
                  value: any,
                  e: ChangeEvent<HTMLInputElement>,
              ) => void
          }
    other?: object
}

// Form Text Area
export interface FormTextAreaProps {
    id?: string
    name: string
    className?: string
    label?: string
    required?: boolean
    disabled?: boolean
    classNameInput?: string
    autoComplete?: string
    placeholder?: string
    readOnly?: boolean
    rows?: number
    cols?: number
    other?: TextareaHTMLAttributes<HTMLTextAreaElement>
    value?: any
    actions?: {
        onChange?: (
            name: string,
            value: any,
            e: ChangeEvent<HTMLInputElement>,
        ) => void
    }
}

// Form Upload File
export type FormUploadFileIframeProps = {
    detail: Record<string, string>
    dataBy: string
}

export interface FormUploadFileProps
    extends InputHTMLAttributes<HTMLInputElement> {
    name: string
    label?: string
    classNameLabel?: string
    classNameLayoutImage?: string
    subTitle?: string
    actions?: {
        onChange: (
            name: string,
            value: any,
            event?: ChangeEvent<HTMLInputElement>,
        ) => void
        handleDataFiles: (files: any[] | any) => void
    }
    isMulti?: boolean
    isGeneralFile?: boolean
    accepts?: string[] | any[]
    urlFiles?: string[] | any[]
    maxSize?: number
    nameFileDefault?: string
    renderLayout?: void | any
    renderConfig?: object | any
    isPreview?: boolean
    isResetList?: boolean
    isUseHook?: boolean
    isEdit?: boolean
    idAreaUpload?: string
    idBtnPaste?: string
    dataPreviewBy?: string
}

export interface LayoutImageAndDocumentProps {
    dataImage?: {
        name: string
        size: number | any
        type: string
    }
    dataPreviewBy?: string
    dataDocument?: {
        name: string
        size: number | any
        type: string
    }
    passIndex: any
    idInput?: string
    classNameLayoutImage?: string
    actions: {
        previewDetail?: (isOpen: boolean, index: number) => void
        remove: (index: number) => void
    }
}

export interface FileType extends Blob {
    name: string
    size: number
    type: string
}

// Label Form
export interface LabelProps {
    label?: string | ReactNode
    dataId?: string
    required?: boolean
}

// Row Form
export interface RowFormProps {
    label: string | ReactNode
    children: ReactNode
    classNameColumnLabel?: string
    classNameColumnChild?: string
    className?: string
    classNameLabel?: string
    secondLabel?: string | ReactNode
    isRequired?: boolean
}

// Input Phone Number
export type InputPhoneNumberProps = PhoneInputProps & {
    id?: string
    className?: string
    label?: string | ReactNode
    dialCode?: string
    name?: string

    required?: boolean
    readOnly?: boolean

    actions?: {
        onChange: (value: unknown, dialCode: string) => void
    }
}

export type FormInputPhoneNumberProps = InputPhoneNumberProps & {
    nameDialCode?: string
    updateDialCode?: boolean
}

// Text Editor
export type TextEditorProps = {
    label?: string
    value: string
    onChange: (content: string) => void
    readOnly?: boolean
    placeholder?: string
    required?: boolean
}
