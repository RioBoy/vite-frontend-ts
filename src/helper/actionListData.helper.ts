import { ChangeEvent } from 'react'
import { objectRenderAction } from '@/config/objectData.config'
import { ObjRenderAction } from '@/config/type/config.type'

export const findDetailDataInList = <
    T extends Record<string, unknown>,
    K extends keyof T = 'id',
>(
    list: T[],
    selected: T,
    key: K = 'id' as K,
): T => {
    return list.find((e) => e?.[key] === selected?.[key])
}

export const showColumnAction = (
    permission: boolean,
    content: string = '',
    className: string = '',
): ObjRenderAction =>
    !permission ? null : objectRenderAction(content, className)

export const actionMultiChecked = (
    event: ChangeEvent<HTMLInputElement>,
    list: string[] = [],
) => {
    const target = event.target
    const value = target.value

    if (target.checked) {
        list.splice(list.length, 0, value)
    } else {
        const findIndex = list.findIndex((e) => e == value)

        if (findIndex > -1) {
            list.splice(findIndex, 1)
        }
    }

    return list
}
