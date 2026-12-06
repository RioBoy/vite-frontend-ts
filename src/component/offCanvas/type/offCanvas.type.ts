import { MouseEvent, ReactNode } from 'react'

// OffCanvas General
export interface OffCanvasContentWithFormWrapProps {
    className?: string
    actions: {
        handleSubmit: () => void
    }
    children: ReactNode
}

export type OffCanvasContentDefaultProps = Pick<
    OffCanvasGeneralProps,
    | 'title'
    | 'classNameHeader'
    | 'classNameBody'
    | 'isHideTitle'
    | 'isHideClose'
    | 'isUseFooter'
    | 'footerContent'
    | 'children'
    | 'closeAction'
> & {
    offCanvasLabel: string
}

export interface OffCanvasGeneralProps {
    id: string
    className?: string
    classNameHeader?: string
    classNameBody?: string
    zIndex?: number | string
    width?: number | string
    isCloseAnywhere?: boolean
    isScrollable?: boolean
    isHideClose?: boolean
    isHideTitle?: boolean
    isNoBackdrop?: boolean

    isUseFooter?: boolean
    footerContent?: ReactNode

    closeAction?: (event?: MouseEvent<HTMLButtonElement>) => void
    title?: ReactNode
    children?: ReactNode

    classNameForm?: string

    isUseFormWrap?: boolean
    actions?: {
        handleSubmit: () => void
    }
}
