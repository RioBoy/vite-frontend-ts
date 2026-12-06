import { HTMLAttributes, ReactNode } from 'react'

export interface TrTextLoadProps {
    colSpan: number
    isLoading?: boolean
    text?: string
    className?: string
}

interface TableHead {
    content?: ReactNode
    className?: string
    attribute?: HTMLAttributes<HTMLTableCellElement>
}

export interface TableData {
    content?: ReactNode
    className?: string
    attribute?: HTMLAttributes<HTMLTableCellElement>
}

export type TableCell = TableData | ReactNode

export interface TableThemeLogicProps {
    ths: (TableHead | string)[]
    tds?: TableCell[][]
    isLoading?: boolean
    className?: string
    classNameBgHead?: string
    isHover?: boolean
    children?: ReactNode
    isNoWrap?: boolean
    isWrapHeader?: boolean
    isSelected?: boolean
    selectedId?: string | number
    id?: string
    classNameNotAvailable?: string
    titleRow?: string
}

export type TableRowThemeLogicProps = Pick<
    TableThemeLogicProps,
    'ths' | 'tds' | 'isLoading' | 'children' | 'isSelected' | 'selectedId'
> & {
    isUseDefaultClassNameRowHead?: boolean
    classNameTableRowHead?: string
    classNameTableRowBody?: string
}
