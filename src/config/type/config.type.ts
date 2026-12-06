import { ReactNode } from 'react'

export type PermissionConfig = {
    all: string
    view: string
    create: string
    update: string
    delete: string
}

export type ObjRadioButton = {
    defaultValue: string | number | boolean
    label: string
}

export type ObjSelectOption = {
    value: string | number
    label: string | number
}

export type ObjSelectOptionFormUploadFile = {
    name: string
    placeholder: string
    options: any[]
}

export type ObjTreeStatus = {
    key: string | number
    title: string
    value: string | number
    id: string | number
    children: any[]
}

export type ObjColorSetting = {
    name: string
    color: string
}

export type ObjStatusStyle = {
    statusStyle: object | any
    backgroundColor: string
    color: string
}

export type ObjRenderAction = {
    content: string | ReactNode
    className: string
}

export type ObjAvatarTitle = {
    title?: string
}
