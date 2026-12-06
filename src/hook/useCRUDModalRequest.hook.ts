import { useState } from 'react'
import { MDGeneralFormCRUD } from '@/config/modal.config'
import actionModal from '@/helper/base/actionModal.helper'
import { UseCRUDModalRequestOptions } from './type/hook.type'

const useCRUDModalRequestHook = <
    TDetail extends { id: number },
    TForm = unknown,
>({
    modalCRUDId = MDGeneralFormCRUD,
    emptyParam = null,
    mapDetailToFormRequest,
}: UseCRUDModalRequestOptions<TDetail, TForm>) => {
    const [formRequest, setFormRequest] = useState<TForm | null>(emptyParam)
    const [detailData, setDetailData] = useState<TDetail | null>(null)
    const [selectedId, setSelectedId] = useState<number>(0)
    const [isEdit, setIsEdit] = useState<boolean>(false)

    const _handleOpenModal = (
        isEditMode: boolean,
        data: TDetail | null = null,
    ) => {
        setIsEdit(isEditMode)
        setSelectedId(data?.id ?? 0)

        const mapped =
            data && mapDetailToFormRequest
                ? mapDetailToFormRequest(data)
                : emptyParam
        setFormRequest(mapped)
        setDetailData(data)

        if (modalCRUDId) actionModal(modalCRUDId)
    }

    const _handleAdd = (data: TDetail | null = null) =>
        _handleOpenModal(false, data)

    const _handleUpdate = (data: TDetail | null = null) =>
        _handleOpenModal(true, data)

    const _handleClose = () => {
        if (modalCRUDId) actionModal(modalCRUDId, true)

        setIsEdit(false)
        setSelectedId(0)
        setFormRequest(emptyParam)
        setDetailData(null)
    }

    const _handleReset = () => {
        setFormRequest(emptyParam)
        setDetailData(null)
        setSelectedId(0)
        setIsEdit(false)
    }

    return {
        __formRequest: formRequest,
        __detailData: detailData,
        __selectedId: selectedId,
        __isEdit: isEdit,
        __setFormRequest: setFormRequest,
        __setDetailData: setDetailData,
        __setSelectedId: setSelectedId,
        __setIsEdit: setIsEdit,
        __actionAddModal: _handleAdd,
        __actionUpdateModal: _handleUpdate,
        __actionCloseModal: _handleClose,
        __actionReset: _handleReset,
    }
}

export default useCRUDModalRequestHook
