import { ReactNode } from 'react'
import { isEmpty } from 'lodash'
import {
    ObjAvatarTitle,
    ObjColorSetting,
    ObjRadioButton,
    ObjRenderAction,
    ObjSelectOption,
    ObjSelectOptionFormUploadFile,
    ObjStatusStyle,
    ObjTreeStatus,
} from './type/config.type'

export const objectRadioButton = (
    defaultValue: string | number | boolean,
    label: string,
): ObjRadioButton => ({
    defaultValue,
    label,
})

export const objectSelectOption = (
    value: string | number,
    label: string | number,
): ObjSelectOption => ({ value, label })

export const objectSelectOptionFormUploadFile = (
    name: string,
    placeholder: string,
    options: any[],
): ObjSelectOptionFormUploadFile => ({ name, placeholder, options })

export const objectTreeStatus = (
    key: string | number,
    title: string,
    value: string | number,
    id: string | number,
    children: Array<{
        key: string | number
        title: string
        value: string | number
        id: string | number
        children: any[]
    }> = [],
): ObjTreeStatus => ({
    key,
    title,
    value,
    id,
    children,
})

export const objectColorSetting = (
    name: string,
    color: string,
): ObjColorSetting => ({ name, color })

export const objectStatusStyle = (
    statusStyle: object | any,
    backgroundColor: string = '',
    color: string = '',
): ObjStatusStyle => ({
    statusStyle,
    backgroundColor: backgroundColor || ' bg-' + statusStyle,
    color: color || ' color-' + statusStyle,
})

export const objectRenderAction = (
    content: string | ReactNode,
    className: string,
): ObjRenderAction => ({
    content,
    className,
})

// Title AvatarInTable (created/updated by). Nama kosong → objek kosong, sehingga
// AvatarInTable memakai title default "By System"
export const objectAvatarTitle = (title?: string | null): ObjAvatarTitle =>
    !isEmpty(title) && title !== '-' ? { title } : {}
