import { useState, useEffect, FC } from 'react'
import { isEmpty, isFunction } from 'lodash'
import { MDGeneralFormCRUD } from '@/config/modal.config'
import { isSuccess } from '@/helper/base/condition.helper'
import ModalMiddle from '@/component/modal/ModalMiddle'
import FormWrap from '@/component/wrapping/Form.wrap'
import { WrapFormContext } from '@/context/Form.context'
import FormInput from '@/component/form/FormInput'
import { BtnPrimary } from '@/component/general/Button'
import { TextIconLoading } from '@/component/general/TextDefault'
import {
    ModalActionCRUDConfig,
    ModalWithActionFormCRUDLogicProps,
} from './type/misc.type'

const dataConfig: ModalActionCRUDConfig = {
    urlAPIAdd: async () => ({}),
    urlAPIUpdate: async () => ({}),
    initialForm: () => {},
    callBack: () => {},
    emptySelect: () => {},
}

const ModalWithActionFormCRUDLogic: FC<ModalWithActionFormCRUDLogicProps> = (
    props,
) => {
    const {
        id = MDGeneralFormCRUD,
        title = 'Category',
        label = 'Name',
        name = 'name',
        placeholder = 'e.g Hotel',
        defaultInputType = 'text',
        detail = {},
        formRequest = {},

        classNameModalDialog = '',
        width = 650,

        isAdd = false,
        isEdit = false,
        isHideClose = true,
        isNeedAction = true,
        isUseDefaultInput = true,
        defaultInputNumberOnly = false,

        isCentered = false,
        isScrollable = false,
        isUseDefaultTitle = true,

        defaultInputOtherConfig = {},
        externalForm = null,
        actions = {
            change: () => {},
            toggleModal: () => {},
            other: {},
        },
        configHandle = {
            ...dataConfig,
        },
    } = props

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const _handleCancel = () => {
        actions.toggleModal({})
        configHandle.emptySelect()
    }

    const _handleSubmitAdd = (action: boolean = true) => {
        setIsLoading(true)

        configHandle
            .urlAPIAdd()
            .then((resData) => {
                setIsLoading(false)

                if (isSuccess(resData)) {
                    configHandle.callBack(resData.result)

                    if (action) {
                        _handleCancel()
                    }
                }
            })
            .catch((err) => {
                console.log('err', err)
                setIsLoading(false)
            })
    }

    const _handleSubmitUpdate = (action: boolean = true) => {
        setIsLoading(true)

        configHandle
            .urlAPIUpdate()
            .then((resData) => {
                setIsLoading(false)

                if (isSuccess(resData)) {
                    configHandle.callBack(resData.result)

                    if (action) {
                        _handleCancel()
                    }
                }
            })
            .catch((err) => {
                console.log('err', err)
                setIsLoading(false)
            })
    }

    const _handleSubmit = () => {
        isEdit && !isAdd && detail?.id
            ? _handleSubmitUpdate(isNeedAction)
            : _handleSubmitAdd(isNeedAction)
    }

    useEffect(() => {
        if (isEdit && isFunction(configHandle.initialForm)) {
            configHandle.initialForm()
        }
    }, [isEdit, detail?.id])

    return (
        <ModalMiddle
            id={id}
            title={
                isUseDefaultTitle
                    ? (isEdit && !isAdd ? 'Update ' : 'Add ') + title
                    : title
            }
            isHideClose={isHideClose}
            isCentered={isCentered}
            isScrollable={isScrollable}
            classNameModalDialog={classNameModalDialog}
            width={width}
            closeAction={_handleCancel}>
            <FormWrap actions={{ handleSubmit: _handleSubmit }}>
                <WrapFormContext
                    formRequest={formRequest}
                    actions={{
                        change: (name, value) => actions.change(name, value),
                        ...(!isEmpty(actions.other) ? actions.other : {}),
                    }}>
                    {isUseDefaultInput ? (
                        <FormInput
                            label={label}
                            name={name}
                            placeholder={placeholder}
                            type={defaultInputType}
                            isNumberOnly={defaultInputNumberOnly}
                            required
                            {...defaultInputOtherConfig}
                        />
                    ) : null}

                    {!isEmpty(externalForm) ? externalForm : null}
                </WrapFormContext>

                <div className="row mt-3">
                    <div className="col-md-12">
                        <BtnPrimary
                            isOutline
                            disabled={isLoading}
                            handle={_handleCancel}
                            className="me-3">
                            Cancel
                        </BtnPrimary>

                        <BtnPrimary type="submit" disabled={isLoading}>
                            <TextIconLoading
                                name={isEdit && !isAdd ? 'Update' : 'Submit'}
                                isAction={isLoading}
                            />
                        </BtnPrimary>
                    </div>
                </div>
            </FormWrap>
        </ModalMiddle>
    )
}

export default ModalWithActionFormCRUDLogic
