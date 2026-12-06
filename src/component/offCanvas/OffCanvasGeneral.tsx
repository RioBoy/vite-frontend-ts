import { FC, useEffect, useId, useRef } from 'react'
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
                        'offcanvas-header',
                        classNameHeader,
                    )}>
                    <h5 className="title" id={offCanvasLabel}>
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
                                data-bs-dismiss="offcanvas"
                                aria-label="Close"
                            />
                        ))}
                </div>
            ) : null}

            <div
                className={joinClassNameHelper(
                    'offcanvas-body',
                    classNameBody,
                )}>
                {children}
            </div>

            {isUseFooter && !isEmpty(footerContent) ? (
                <div className="offcanvas-footer">{footerContent}</div>
            ) : null}
        </>
    )
}

const OffCanvasGeneral: FC<OffCanvasGeneralProps> = (props) => {
    const {
        id = '',
        title = '',
        className = 'offcanvas-start',
        classNameHeader = '',
        classNameBody = '',

        zIndex = 1055,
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

    const offCanvasRef = useRef<HTMLDivElement>(null)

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

        element.addEventListener('hidden.bs.offcanvas', handleHidden)

        return () => {
            element.removeEventListener('hidden.bs.offcanvas', handleHidden)
        }
    }, [isCloseAnywhere, props.closeAction])

    return (
        <div
            ref={offCanvasRef}
            className={joinClassNameHelper('offcanvas', className)}
            id={id}
            tabIndex={-1}
            data-bs-scroll={isScrollable ? 'true' : 'false'}
            data-bs-backdrop={
                isCloseAnywhere ? 'true' : isNoBackdrop ? 'false' : 'static'
            }
            style={{ zIndex, width }}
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
        </div>
    )
}

export default OffCanvasGeneral
