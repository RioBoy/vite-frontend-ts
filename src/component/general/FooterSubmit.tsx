import { FC } from 'react'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { BtnInfo, BtnPrimary } from './Button'
import { TextIconLoading } from './TextDefault'
import { FooterSubmitProps } from './type/general.type'

const FooterSubmit: FC<FooterSubmitProps> = (props) => {
    const {
        nameSubmit = 'Submit',
        nameCancel = 'Cancel',
        isLoading = false,
        handleCancel = () => {},
        isHideCancel = false,
        isHideSubmit = false,
        position = 'right',
        contentColumnLeft = null,
        classNameColumnRight = 'md:col',

        customContentRight = null,

        // Dropdown
        isDropdown = false,
    } = props

    const classPosition = {
        left: 'text-start',
        right: 'text-end',
        center: 'text-center',
    }

    return (
        <div className="wp-bottom-footer">
            <div className="container-fluid w-100">
                <div className="row flex-nowrap align-items-center">
                    {contentColumnLeft}
                    <div
                        className={joinClassNameHelper(
                            classNameColumnRight,
                            'col-auto ms-auto',
                            classPosition[position],
                        )}>
                        {!isHideCancel ? (
                            <BtnInfo
                                handle={handleCancel}
                                isOutline
                                className="mt-0"
                                disabled={isLoading}>
                                {nameCancel}
                            </BtnInfo>
                        ) : null}

                        {!isHideSubmit ? (
                            <BtnPrimary
                                className="ms-3 mt-0"
                                type="submit"
                                disabled={isLoading}>
                                <TextIconLoading
                                    name={nameSubmit}
                                    isAction={isLoading}
                                />
                            </BtnPrimary>
                        ) : null}

                        {customContentRight}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FooterSubmit
