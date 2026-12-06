import { useEffect, useRef, useState } from 'react'
import {
    DownloadCloud,
    Lock,
    Minus,
    Plus,
    RotateCcw,
    RotateCw,
    Unlock,
    X,
} from 'react-feather'
import { MDGeneralPreviewFile } from '@/config/modal.config'
import actionModal from '@/helper/base/actionModal.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { ModalPreviewFileProps } from './type/misc.type'

const ModalPreviewFile = ({
    id = MDGeneralPreviewFile,
    zIndex = 1055,
    url = '',
    classNameModalDialog = '',
    isImage = false,
    isPDF = false,
    isShowOriginalFile = false,
    isPreviewOriginalFile = false,
    isLoadingPreviewOriginalFile = false,
    actions = {
        handleClose: () => {},
        handleDownload: () => {},
        handlePreviewOriginalFile: () => {},
    },
}: ModalPreviewFileProps) => {
    const defaultZoom = 1
    const maxZoom = 3
    const minZoom = 0.5
    const zoomPerChange = 0.5
    const zoonOnImageClick = 2

    const modalRef = useRef(null)
    const [zoomValue, setZoomValue] = useState(defaultZoom)

    const defaultRotate = 0
    const rotatePerChange = 90

    const [rotateValue, setRotateValue] = useState(defaultRotate)

    const isValidToZoomIn = zoomValue >= maxZoom
    const isValidToZoomOut = zoomValue <= minZoom

    const _handleZoomIn = () => {
        setZoomValue(zoomValue + zoomPerChange)
    }

    const _handleZoomOut = () => {
        setZoomValue(zoomValue - zoomPerChange)
    }

    const _handleRotateLeft = () => {
        setRotateValue((prev) => prev - rotatePerChange)
    }

    const _handleRotateRight = () => {
        setRotateValue((prev) => prev + rotatePerChange)
    }

    const _handleClickImage = () => {
        if (zoomValue >= zoonOnImageClick) {
            setZoomValue(defaultZoom)
        } else {
            setZoomValue(zoonOnImageClick)
        }
    }

    const _handleCloseModal = () => {
        actionModal(id, true)
    }

    useEffect(() => {
        const dataModal = document?.getElementById(id)
        const bsModal = 'hidden.bs.modal'

        const _handleOnModalClosed = () => {
            setZoomValue(defaultZoom)
            setRotateValue(defaultRotate)
            actions?.handleClose?.()
        }

        dataModal?.addEventListener(bsModal, _handleOnModalClosed)

        return () => {
            dataModal?.removeEventListener(bsModal, _handleOnModalClosed)
        }
    }, [])

    return (
        <div
            className="modal modal-preview-file fade overflow-auto"
            id={id}
            style={{ zIndex: zIndex }}
            data-bs-keyboard="true"
            data-bs-backdrop="true"
            role="dialog"
            aria-hidden="true">
            <div
                className={joinClassNameHelper(
                    'modal-dialog modal-dialog-centered',
                    classNameModalDialog,
                )}>
                <div className="modal-content bg-transparent">
                    {isImage ? (
                        <div
                            className="w-100 px-md-3 py-3 text-center h-75 d-flex flex-column justify-content-center align-items-center"
                            ref={modalRef}>
                            <img
                                src={url}
                                alt="image preview"
                                title="Click to zoom in/out"
                                className="preview-image"
                                style={{
                                    transform: `scale(${zoomValue}) rotate(${rotateValue}deg)`,
                                    cursor:
                                        zoomValue >= zoonOnImageClick
                                            ? 'zoom-out'
                                            : 'zoom-in',
                                    width: '100%',
                                    maxHeight: '550px',
                                    objectFit: 'contain',
                                    objectPosition: 'center',
                                }}
                                onClick={_handleClickImage}
                            />
                        </div>
                    ) : isPDF ? (
                        <iframe src={url} className="w-100 preview-pdf-frame" />
                    ) : null}
                </div>
            </div>
            {isImage ? (
                <div className="toolbar-wrapper">
                    <div className="toolbar-section">
                        <button
                            type="button"
                            title="Zoom Out"
                            disabled={isValidToZoomOut}
                            onClick={_handleZoomOut}>
                            <Minus size={18} />
                        </button>
                        <div className="zoom-value">{zoomValue * 100}%</div>
                        <button
                            type="button"
                            title="Zoom In"
                            disabled={isValidToZoomIn}
                            onClick={_handleZoomIn}>
                            <Plus size={18} />
                        </button>
                    </div>

                    <div className="toolbar-section">
                        <button
                            type="button"
                            title="Rotate Left"
                            onClick={_handleRotateLeft}>
                            <RotateCcw size={18} />
                        </button>
                    </div>

                    <div className="toolbar-section">
                        <button
                            type="button"
                            title="Rotate Right"
                            onClick={_handleRotateRight}>
                            <RotateCw size={18} />
                        </button>
                    </div>

                    <div
                        className="toolbar-section"
                        title="Download"
                        onClick={actions?.handleDownload}>
                        <button type="button">
                            <DownloadCloud size={18} />
                        </button>
                    </div>

                    {isShowOriginalFile ? (
                        <div
                            className="toolbar-section"
                            title={
                                isPreviewOriginalFile
                                    ? 'Preview Watermark File'
                                    : 'Preview Original File'
                            }
                            onClick={
                                isLoadingPreviewOriginalFile
                                    ? null
                                    : actions?.handlePreviewOriginalFile
                            }>
                            <button
                                type="button"
                                disabled={isLoadingPreviewOriginalFile}>
                                {isLoadingPreviewOriginalFile ? (
                                    <span
                                        className="spinner-border spinner-border-sm"
                                        role="status"></span>
                                ) : isPreviewOriginalFile ? (
                                    <Lock size={18} />
                                ) : (
                                    <Unlock size={18} />
                                )}
                            </button>
                        </div>
                    ) : null}

                    <div
                        className="toolbar-section"
                        title="Close Preview"
                        onClick={_handleCloseModal}>
                        <button type="button">
                            <X size={18} />
                        </button>
                    </div>
                </div>
            ) : null}
        </div>
    )
}

export default ModalPreviewFile
