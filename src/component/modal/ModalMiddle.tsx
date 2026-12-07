import { CSSProperties, FC } from 'react'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { ModalMiddleProps, ModalUITitleProps } from './type/modal.type'

const UITitle: FC<ModalUITitleProps> = ({ title = '', titleSecond = '' }) => (
    <div>
        {title ? <h3 className="dialog-title title">{title}</h3> : null}
        {titleSecond ? <p className="mb-0 fs-14">{titleSecond}</p> : null}
    </div>
)

const DEFAULT_WIDTH = 650

// Lebar kosong ('') kembali ke default, angka (juga string angka seperti '300')
// diberi `px`. Tanpa ini `--dialog-width` tidak sah dan dialog memakai lebar
// bawaan Bootstrap (500px).
const _widthDialog = (width: string | number) => {
    if (width === '' || width === null || width === undefined) {
        return `${DEFAULT_WIDTH}px`
    }

    return typeof width === 'number' || /^\d+$/.test(width)
        ? `${width}px`
        : width
}

// Bootstrap 6: <dialog class="dialog">. Dibuka/ditutup dengan actionModal(id).
// Dialog native ada di top layer, jadi tidak perlu z-index untuk modal bertumpuk.
const ModalMiddle: FC<ModalMiddleProps> = ({
    id = '',
    className = '',
    isHideTitle = false,
    isCloseAnywhere = false,
    classNameContent = '',
    classNameBody = '',
    title = '',
    titleSecond = '',
    isScrollable = true,
    isSlideUp = false,
    classNameModalDialog = '',
    width = DEFAULT_WIDTH,
    isHideClose = false,
    footerContent = null,
    classNameFooter = '',
    closeAction,
    children,
}) => {
    const styleWidth = {
        '--dialog-width': _widthDialog(width),
    } as CSSProperties

    return (
        <dialog
            id={id}
            className={joinClassNameHelper(
                'dialog px-0',
                className,
                classNameModalDialog,
                classNameContent,
                {
                    'dialog-scrollable': isScrollable,
                    'dialog-slide-up': isSlideUp,
                },
            )}
            style={styleWidth}
            data-bs-keyboard={isCloseAnywhere ? 'true' : 'false'}
            data-bs-backdrop={isCloseAnywhere ? 'true' : 'static'}>
            {!isHideTitle ? (
                <div className="dialog-header border-0 align-items-start">
                    <UITitle title={title} titleSecond={titleSecond} />

                    {!isHideClose ? (
                        <button
                            type="button"
                            className="btn-close ms-auto"
                            aria-label="Close"
                            data-bs-dismiss={closeAction ? undefined : 'dialog'}
                            onClick={() => closeAction?.()}
                        />
                    ) : null}
                </div>
            ) : null}

            <div className={joinClassNameHelper('dialog-body', classNameBody)}>
                {children}
            </div>

            {footerContent ? (
                <div
                    className={joinClassNameHelper(
                        'dialog-footer',
                        classNameFooter,
                    )}>
                    {footerContent}
                </div>
            ) : null}
        </dialog>
    )
}

export default ModalMiddle
