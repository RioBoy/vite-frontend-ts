import { FC } from 'react'
import { MDGeneralPreviewFile } from '@/config/modal.config'
import { isUrlImage, isUrlPDF } from '@/config/storage.config'
import actionModal from '@/helper/base/actionModal.helper'
import ModalPreviewPDF from '@/component/modal/ModalPreviewPDF'
import ModalPreviewImage from '@/component/modal/ModalPreviewImage'
import { HyperLink } from './HyperLink'
import { PreviewFileLinkProps } from './type/customDevComponent.type'

const PreviewFileLink: FC<PreviewFileLinkProps> = ({
    url = '',
    text = 'Show File',
    className = '',
    modalId = MDGeneralPreviewFile,
    modalTitle = '',
    children,
}) => {
    const isPdf = isUrlPDF(url)
    const isImage = isUrlImage(url)
    const isFileSupportInModal = isPdf || isImage

    const _handleOpenModal = () => {
        actionModal(modalId, false)
    }

    return (
        <>
            <HyperLink
                url={url}
                isOpenNewTab={!isFileSupportInModal}
                isOverrideUrl={isFileSupportInModal}
                className={className}
                actions={{
                    click: _handleOpenModal,
                }}>
                {children ? children : text}
            </HyperLink>

            {isPdf ? (
                <ModalPreviewPDF id={modalId} src={url} title={modalTitle} />
            ) : isImage ? (
                <ModalPreviewImage id={modalId} src={url} />
            ) : null}
        </>
    )
}

export default PreviewFileLink
