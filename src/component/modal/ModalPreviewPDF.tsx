import { FC, useEffect, useLayoutEffect, useRef } from 'react'
import { MDGeneralPreviewFile } from '@/config/modal.config'
import actionModal from '@/helper/base/actionModal.helper'
import ModalMiddle from './ModalMiddle'
import { ModalPreviewPDFProps } from './type/modal.type'

const ModalPreviewPDF: FC<ModalPreviewPDFProps> = ({
    id = MDGeneralPreviewFile,
    title = 'Preview PDF',
    src = '',
    style = {},
    isPassCheckFileType = false,
    isDisableAction = false,
}) => {
    const frameRef = useRef(null)
    const isValid = isPassCheckFileType
        ? true
        : src.endsWith('.pdf') || src.startsWith('data:application/pdf')

    const _url = isDisableAction
        ? `${src}#toolbar=0&navpanes=0&scrollbar=1`
        : src

    useEffect(() => {
        if (isDisableAction) {
            const frameElement = frameRef.current

            // ONLY block actions inside modal
            const handleContextMenu = (e) => {
                if (frameElement && frameElement.contains(e.target)) {
                    e.preventDefault()
                }
            }

            const handleKeyDown = (e) => {
                const blocked = ['s', 'u', 'p']
                if (
                    e.ctrlKey &&
                    blocked.includes(e.key.toLowerCase()) &&
                    frameElement.contains(document.activeElement)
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
    }, [])

    useLayoutEffect(() => {
        return () => {
            actionModal(id, true)
        }
    }, [])

    return (
        <ModalMiddle id={id} isHideClose isCloseAnywhere title={title}>
            {isValid ? (
                <div ref={frameRef}>
                    <iframe
                        src={_url}
                        className="w-100"
                        style={{
                            height: style?.height || '80vh',
                            pointerEvents: 'auto',
                            userSelect: 'none',
                            ...style,
                        }}
                        onContextMenu={(e) => e.preventDefault()}
                    />

                    {/* OVERLAY preventing actions inside frame */}
                    {isDisableAction ? (
                        <div
                            className="modal-preview-pdf-overlay"
                            onContextMenu={(e) => e.preventDefault()}
                        />
                    ) : null}
                </div>
            ) : (
                <p className="text-center py-3 text-neutral-300">
                    Failed to preview PDF
                </p>
            )}
        </ModalMiddle>
    )
}

export default ModalPreviewPDF
