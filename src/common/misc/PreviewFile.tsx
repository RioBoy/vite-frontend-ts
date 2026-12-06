import { useState } from 'react'
import { Eye } from 'iconsax-react'
import { MDGeneralPreviewFile } from '@/config/modal.config'
import actionModal from '@/helper/base/actionModal.helper'
import { useGetFileStorage } from '@/hook/useGetFileStorage.hook'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import HoverZoom from '@/component/general/HoverZoom'
import { downloadBlob } from '@/config/storage.config'
import CreatePortalLayout from '@/component/layout/CreatePortal.layout'
import IconBase from '@/component/general/IconBase'
import ModalPreviewFile from './ModalPreviewFile'
import { PreviewFileProps } from './type/misc.type'

const PreviewFile = ({
    id = MDGeneralPreviewFile,
    url = '',

    classNameThumbnail = '',
    thumbnailStyle = {},

    isUseDefaultThumbnailImageClassName = true,
    classNameThumbnailImage = '',
    thumbnailImageStyle = {},

    buttonText = 'Preview File',
    classNameButton = '',
    classNameError = '',
    classNameModalDialog = '',
    errorText = 'Error while loading file',
    classNameLoading = '',
    loadingText = 'Loading . . .',
    downloadFileName = '',
    isShowOriginalFile = false,
    isUseOnlyPreviewText = false,

    actions = {
        onPreview: () => {},
        onClosePreview: () => {},
    },
}: PreviewFileProps) => {
    const [isPreviewOriginalFile, setIsPreviewOriginalFile] = useState(false)

    const {
        __fileUrl,
        __fileBlob,
        __fileOriginalBlob,
        __fileOriginalUrl,
        __isLoading,
        __isFileTypeImage,
        __isFileTypePDF,
        __handleGetOriginalFile,
    } = useGetFileStorage(url)

    const _handlePreviewOriginalFile = () => {
        __handleGetOriginalFile()
        setIsPreviewOriginalFile(!isPreviewOriginalFile)
    }

    const _handlePreviewFile = () => {
        setTimeout(
            () => {
                actionModal(id)
            },
            actions.onPreview ? 100 : 0,
        )
        actions.onPreview?.()
    }

    const _handleDownloadFile = () => {
        downloadBlob(
            isPreviewOriginalFile ? __fileOriginalBlob : __fileBlob,
            downloadFileName,
        )
    }

    const _handlePreviewClose = () => {
        setIsPreviewOriginalFile(false)
        actions.onClosePreview?.()
    }

    return __isLoading && !__fileUrl ? (
        <span className={classNameLoading}>{loadingText}</span>
    ) : !__fileUrl ? (
        <span className={classNameError}>{errorText}</span>
    ) : (
        <>
            {__isFileTypeImage ? (
                // Image for Thumbnail
                <div
                    className={joinClassNameHelper(
                        'wrap-img-document rounded-3 overflow-hidden border-0',
                        classNameThumbnail,
                    )}
                    style={thumbnailStyle}
                    onClick={() => _handlePreviewFile()}>
                    <HoverZoom />
                    <img
                        src={__fileUrl}
                        className={joinClassNameHelper(
                            {
                                'data-img': isUseDefaultThumbnailImageClassName,
                            },
                            classNameThumbnailImage,
                        )}
                        style={thumbnailImageStyle}
                    />
                </div>
            ) : isUseOnlyPreviewText ? (
                <p
                    className="fs-14 text-blue-300 text-underline w-fit-content cursor-pointer mb-0"
                    onClick={() =>
                        __isFileTypePDF
                            ? _handlePreviewFile()
                            : _handleDownloadFile()
                    }>
                    {buttonText}
                </p>
            ) : (
                // Button Preview File
                <button
                    type="button"
                    disabled={__isLoading}
                    className={joinClassNameHelper(
                        'btn border border-gray-400 hover-opacity-75',
                        classNameButton,
                    )}
                    onClick={() =>
                        __isFileTypePDF
                            ? _handlePreviewFile()
                            : _handleDownloadFile()
                    }>
                    <div className="d-flex align-items-center text-neutral-200 gap-4 lh-1">
                        {buttonText}

                        {__isLoading ? (
                            <div
                                className="spinner-border spinner-size-15"
                                role="status"
                            />
                        ) : (
                            <IconBase icon={Eye} variant="Bulk" size={16} />
                        )}
                    </div>
                </button>
            )}

            {/* Preview Full Screen */}
            {__isFileTypeImage || __isFileTypePDF ? (
                <CreatePortalLayout>
                    <ModalPreviewFile
                        id={id}
                        isImage={__isFileTypeImage}
                        isPDF={__isFileTypePDF}
                        isPreviewOriginalFile={isPreviewOriginalFile}
                        isLoadingPreviewOriginalFile={__isLoading}
                        isShowOriginalFile={isShowOriginalFile}
                        url={
                            isPreviewOriginalFile && !__isLoading
                                ? __fileOriginalUrl || ''
                                : __fileUrl || ''
                        }
                        classNameModalDialog={classNameModalDialog}
                        actions={{
                            handleDownload: _handleDownloadFile,
                            handlePreviewOriginalFile:
                                _handlePreviewOriginalFile,
                            handleClose: _handlePreviewClose,
                        }}
                    />
                </CreatePortalLayout>
            ) : null}
        </>
    )
}

export default PreviewFile
