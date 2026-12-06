import { FC } from 'react'
import { MDGeneralConfirm } from '@/config/modal.config'
import { BtnPrimary } from '@/component/general/Button'
import { TextIconLoading } from '@/component/general/TextDefault'
import ModalMiddle from '@/component/modal//ModalMiddle'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { ModalConfirmProps } from './type/modal.type'

const ModalConfirm: FC<ModalConfirmProps> = ({
    id = MDGeneralConfirm,
    title = 'Are you sure to logout?',
    titleButton = 'Submit',
    width = 500,
    isLoading = false,
    isOutlineCancel = false,
    isOutlineSubmit = true,
    isMDRemove = false,
    isScrollable = true,
    actions = {
        handleSubmit: () => {},
        handleCancel: () => {},
    },
    dataIcon = '',
    children = '',
}) => {
    return (
        <ModalMiddle
            id={id}
            width={width}
            isScrollable={isScrollable}
            isHideClose
            isCentered
            isRemoveConfirm>
            <div
                className={joinClassNameHelper(
                    'row',
                    isMDRemove ? 'mb-2' : 'mb-3',
                )}>
                <div className="col-md-12 text-center">
                    {dataIcon || ''}

                    {isMDRemove ? (
                        <h5 className="mb-2">{title}</h5>
                    ) : (
                        <h5 className="fw-400 mb-0">{title}</h5>
                    )}

                    {children}
                </div>
            </div>

            <div className="row">
                <div className="col-md-12 text-center">
                    <BtnPrimary
                        isOutline={isOutlineCancel}
                        disabled={isLoading}
                        handle={actions.handleCancel}
                        className="btn-sm me-2">
                        Cancel
                    </BtnPrimary>

                    <BtnPrimary
                        isOutline={isOutlineSubmit}
                        disabled={isLoading}
                        handle={actions.handleSubmit}
                        className="btn-sm">
                        <TextIconLoading
                            name={titleButton}
                            isAction={isLoading}
                        />
                    </BtnPrimary>
                </div>
            </div>
        </ModalMiddle>
    )
}

export default ModalConfirm
