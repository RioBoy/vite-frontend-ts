import { CSSProperties, FC, useEffect, useId, useRef } from 'react'
import { isEmpty, isFunction } from 'lodash'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import FormWrap from '@/component/wrapping/Form.wrap'
import {
    OffCanvasContentDefaultProps,
    OffCanvasContentWithFormWrapProps,
    OffCanvasGeneralProps,
} from './type/offCanvas.type'

const OffCanvasContentWithFormWrap: FC<OffCanvasContentWithFormWrapProps> = ({
    className = '',
    children = null,
    actions = { handleSubmit: () => {} },
}) => {
    return (
        <FormWrap
            className={className}
            actions={{ handleSubmit: actions.handleSubmit }}>
            {children}
        </FormWrap>
    )
}

const OffCanvasContentDefault: FC<OffCanvasContentDefaultProps> = (props) => {
    const {
        title = '',
        classNameHeader = '',
        classNameBody = '',

        offCanvasLabel = '',

        isHideTitle = false,
        isHideClose = false,

        isUseFooter = false,
        footerContent = null,

        children = null,
    } = props

    return (
        <>
            {!isHideTitle ? (
                <div
                    className={joinClassNameHelper(
                        'drawer-header',
                        classNameHeader,
                    )}>
                    <h5 className="drawer-title title" id={offCanvasLabel}>
                        {title}
                    </h5>

                    {!isHideClose &&
                        (isFunction(props.closeAction) ? (
                            <button
                                type="button"
                                className="btn-close"
                                aria-label="Close"
                                onClick={props.closeAction}
                            />
                        ) : (
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="drawer"
                                aria-label="Close"
                            />
                        ))}
                </div>
            ) : null}

            <div className={joinClassNameHelper('drawer-body', classNameBody)}>
                {children}
            </div>

            {isUseFooter && !isEmpty(footerContent) ? (
                <div className="drawer-footer">{footerContent}</div>
            ) : null}
        </>
    )
}

const OffCanvasGeneral: FC<OffCanvasGeneralProps> = (props) => {
    const {
        id = '',
        title = '',
        className = 'drawer-start',
        classNameHeader = '',
        classNameBody = '',

        width = 400,

        isHideTitle = false,
        isHideClose = false,
        isCloseAnywhere = false,
        isScrollable = false,
        isNoBackdrop = false,

        isUseFooter = false,
        footerContent = null,

        children = null,

        classNameForm = '',

        isUseFormWrap = false,
        actions = {
            handleSubmit: () => {},
        },
    } = props

    const offCanvasRef = useRef<HTMLDialogElement>(null)

    const uniqueId = useId()
    const offCanvasLabel = `label-${id || uniqueId}`

    const shouldUseFormWrap = isUseFormWrap && isFunction(actions?.handleSubmit)

    useEffect(() => {
        const element = offCanvasRef.current

        if (!element || !isCloseAnywhere || !isFunction(props.closeAction)) {
            return
        }

        const handleHidden = () => {
            props.closeAction?.()
        }

        element.addEventListener('hidden.bs.drawer', handleHidden)

        return () => {
            element.removeEventListener('hidden.bs.drawer', handleHidden)
        }
    }, [isCloseAnywhere, props.closeAction])

    const styleWidth = {
        '--drawer-width': typeof width === 'number' ? `${width}px` : width,
    } as CSSProperties

    // Bootstrap 6: <dialog class="drawer">. Dibuka/ditutup dengan actionOffCanvas(id).
    return (
        <dialog
            ref={offCanvasRef}
            className={joinClassNameHelper('drawer', className)}
            id={id}
            data-bs-scroll={isScrollable ? 'true' : 'false'}
            data-bs-backdrop={
                isCloseAnywhere ? 'true' : isNoBackdrop ? 'false' : 'static'
            }
            style={styleWidth}
            aria-labelledby={offCanvasLabel}>
            {shouldUseFormWrap ? (
                <OffCanvasContentWithFormWrap
                    className={classNameForm}
                    actions={{
                        handleSubmit: actions.handleSubmit,
                    }}>
                    <OffCanvasContentDefault
                        title={title}
                        classNameHeader={classNameHeader}
                        classNameBody={classNameBody}
                        offCanvasLabel={offCanvasLabel}
                        isHideTitle={isHideTitle}
                        isHideClose={isHideClose}
                        isUseFooter={isUseFooter}
                        footerContent={footerContent}
                        closeAction={props.closeAction}>
                        {children}
                    </OffCanvasContentDefault>
                </OffCanvasContentWithFormWrap>
            ) : (
                <OffCanvasContentDefault
                    title={title}
                    classNameHeader={classNameHeader}
                    classNameBody={classNameBody}
                    offCanvasLabel={offCanvasLabel}
                    isHideTitle={isHideTitle}
                    isHideClose={isHideClose}
                    isUseFooter={isUseFooter}
                    footerContent={footerContent}
                    closeAction={props.closeAction}>
                    {children}
                </OffCanvasContentDefault>
            )}
        </dialog>
    )
}

export default OffCanvasGeneral
