import { FC, useEffect, useState } from 'react'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    ModalMiddleProps,
    ModalUIContentProps,
    ModalUITitleProps,
} from './type/modal.type'

const UITitle: FC<ModalUITitleProps> = ({ title = '', titleSecond = '' }) => (
    <>
        {title ? <h3 className="title">{title}</h3> : null}
        {titleSecond ? <p className="mb-0 fs-14">{titleSecond}</p> : null}
    </>
)

const UIModalContent: FC<ModalUIContentProps> = ({
    title = '',
    titleSecond = '',
    classNameContent = '',
    classNameBody = '',
    isHideClose = false,
    isHideTitle = false,
    children = null,
    footerContent = null,
    classNameFooter = '',
    ...props
}) => (
    <div className={joinClassNameHelper('modal-content', classNameContent)}>
        {!isHideTitle ? (
            <div className="modal-header border-0 clearfix text-left">
                <UITitle title={title} titleSecond={titleSecond} />

                {!isHideClose &&
                    (typeof props.closeAction === 'function' ? (
                        <button
                            type="button"
                            className="btn-close z-index-1"
                            onClick={() => props.closeAction()}
                        />
                    ) : (
                        <button
                            type="button"
                            className="btn-close z-index-1"
                            data-bs-dismiss="modal"
                            aria-hidden="true"
                        />
                    ))}
            </div>
        ) : null}

        <div className={joinClassNameHelper('modal-body', classNameBody)}>
            {children}
        </div>

        {footerContent ? (
            <div
                className={joinClassNameHelper(
                    'modal-footer',
                    classNameFooter,
                )}>
                {footerContent}
            </div>
        ) : null}
    </div>
)

const ModalMiddle: FC<ModalMiddleProps> = (props) => {
    const {
        id = '',
        className = '',
        isHideTitle = false,
        isCloseAnywhere = false,
        zIndex = 1055,
        classNameContent = '',
        classNameBody = '',
        title = '',
        titleSecond = '',
        classNameModalDialog = '',
        isCentered = true,
        isScrollable = true,
        isSlideUp = false,
        isRemoveConfirm = false,
        width = 650,
        isHideClose = false,
        footerContent = null,
        classNameFooter = '',
        children,
    } = props

    const [mobile, setMobile] = useState(false)

    useEffect(() => {
        const _handleCheckMobile = () => {
            if (typeof window !== 'undefined') {
                const windowMedia =
                    window.matchMedia('(max-width: 425px)').matches
                setMobile(windowMedia)
            }
        }

        _handleCheckMobile()

        window.addEventListener('resize', _handleCheckMobile)

        return () => {
            window.removeEventListener('resize', _handleCheckMobile)
        }
    }, [mobile])

    return (
        <div
            className={joinClassNameHelper('modal fade px-0', className, {
                'slide-up': isSlideUp,
            })}
            id={id}
            tabIndex={1}
            data-bs-keyboard={isCloseAnywhere ? 'true' : 'false'}
            data-bs-backdrop={isCloseAnywhere ? 'true' : 'static'}
            style={{ zIndex }}
            role="dialog"
            aria-hidden="true">
            <div
                className={joinClassNameHelper(
                    'modal-dialog',
                    classNameModalDialog,
                    {
                        'modal-dialog-centered': isCentered,
                        'modal-dialog-scrollable': isScrollable,
                    },
                )}
                style={
                    mobile
                        ? { width: isRemoveConfirm ? '100%' : '' }
                        : { width: width || 650, maxWidth: width || 650 }
                }>
                {isCentered ? (
                    <UIModalContent
                        title={title}
                        titleSecond={titleSecond}
                        classNameContent={classNameContent}
                        classNameBody={classNameBody}
                        isHideTitle={isHideTitle}
                        isHideClose={isHideClose}
                        footerContent={footerContent}
                        classNameFooter={classNameFooter}
                        closeAction={props.closeAction}>
                        {children}
                    </UIModalContent>
                ) : (
                    <div className="modal-content-wrapper">
                        <UIModalContent
                            title={title}
                            titleSecond={titleSecond}
                            classNameContent={classNameContent}
                            classNameBody={classNameBody}
                            isHideTitle={isHideTitle}
                            isHideClose={isHideClose}
                            footerContent={footerContent}
                            classNameFooter={classNameFooter}
                            closeAction={props.closeAction}>
                            {children}
                        </UIModalContent>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ModalMiddle
