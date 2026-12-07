import { useState, useEffect, useRef, useLayoutEffect, FC } from 'react'
import actionModal from '@/helper/base/actionModal.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { ModalPreviewImageProps } from './type/modal.type'

const ModalPreviewImage: FC<ModalPreviewImageProps> = ({
    id = '',
    src = '',
    children = null,
    isWithButton = false,
    buttonText = '',
    actions = {
        handleButtonClick: () => {},
    },
    isDisableAction = false, // prevent download / open new tab
}) => {
    const modalRef = useRef(null)
    const [isZoom, setIsZoom] = useState(false)

    useEffect(() => {
        if (isZoom) {
            setIsZoom(false)
        }

        if (isDisableAction) {
            const modalElement = modalRef.current

            // Prevent right-click only inside modal
            const handleContextMenu = (e) => {
                if (modalElement && modalElement.contains(e.target)) {
                    e.preventDefault()
                }
            }

            // Block shortcuts only when modal is focused
            const handleKeyDown = (e) => {
                const forbiddenKeys = ['s', 'p', 'u']

                if (
                    modalElement &&
                    modalElement.contains(document.activeElement) &&
                    e.ctrlKey &&
                    forbiddenKeys.includes(e.key.toLowerCase())
                ) {
                    e.preventDefault()
                }
            }

            document.addEventListener('contextmenu', handleContextMenu)
            document.addEventListener('keydown', handleKeyDown)

            return () => {
                document.removeEventListener('contextmenu', handleContextMenu)
                document.removeEventListener('keydown', handleKeyDown)
            }
        }
    }, [src])

    useLayoutEffect(() => {
        return () => {
            actionModal(id, true)
        }
    }, [])

    return (
        <dialog
            id={id}
            className="dialog dialog-transparent"
            data-bs-keyboard="true"
            data-bs-backdrop="true">
            {children ? (
                children
            ) : (
                <div
                    className="w-100 md:px-3 py-3 text-center h-75 position-relative d-flex flex-column justify-content-center align-items-center"
                    ref={modalRef}>
                    <img
                        src={src}
                        alt=""
                        title={isZoom ? 'Zoom In' : 'Zoom Out'}
                        onClick={() => setIsZoom((prev) => !prev)}
                        className={joinClassNameHelper(
                            'w-100 zoomable-image',
                            isZoom ? 'zoomed' : '',
                        )}
                    />

                    {isWithButton && !isZoom ? (
                        <button
                            className="btn btn-solid theme-blue text-nowrap position-absolute text-center modal-preview-image-button"
                            onClick={actions?.handleButtonClick}>
                            {buttonText}
                        </button>
                    ) : null}
                </div>
            )}
        </dialog>
    )
}

export default ModalPreviewImage
