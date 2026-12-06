import { FC, useId, useState } from 'react'
import Image from 'rc-image'
import {
    ChevronLeft,
    ChevronRight,
    MinusCircle,
    PlusCircle,
    X,
} from 'react-feather'
import IconPDF from '@/asset/image/icon/flat-pdf-icon.svg'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import {
    checkFileTypeFromUrl,
    IS_TYPE_FILE_PDF,
} from '@/config/objectList.config'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import HoverZoom from '@/component/general/HoverZoom'
import { BtnCircleRemove } from '@/component/general/Button'
import { IframeLayoutProps, PreviewFileModalLogicProps } from './type/misc.type'

const IframeLayout: FC<IframeLayoutProps> = ({ detail, dataBy, index }) => {
    const uniqueId = useId()
    const iframeId = index
        ? `iframe-preview-efaktur-${index}`
        : `iframe-preview-efaktur-${uniqueId}`

    return (
        <iframe
            id={iframeId}
            src={detail[dataBy]}
            className="preview-file-frame"
        />
    )
}

const PreviewFileModalLogic: FC<PreviewFileModalLogicProps> = ({
    dataUrl = '',
    dataBy = 'url',
    dataFile = {},

    classNameWidth = 'w-25',
    classNameImagePreview = '',

    isPreviewUseBorder = true,
    isShowBtnRemove = false,

    actions = {
        remove: () => {},
    },

    children = null,
}) => {
    const [visible, setVisible] = useState<boolean>(false)

    const _handleShowPreviewFile = (isOpen: boolean = true) => {
        setVisible(isOpen)
    }

    const isImage = !checkFileTypeFromUrl(dataUrl, IS_TYPE_FILE_PDF)

    return (
        <Image.PreviewGroup
            preview={{
                icons: {
                    close: <X size={18} />,
                    left: <ChevronLeft size={26} />,
                    right: <ChevronRight size={26} />,
                },
                visible,
                onVisibleChange: (value) => _handleShowPreviewFile(value),
                toolbarRender: !checkFileTypeFromUrl(dataUrl, IS_TYPE_FILE_PDF)
                    ? (_, { actions: { onZoomIn, onZoomOut } }) => {
                          return (
                              <div className="rc-image-preview-operations">
                                  <button
                                      className="bg-transparent border-0 text-reset rc-image-preview-operations-operation rc-image-preview-operations-operation-zoomIn"
                                      onClick={onZoomOut}>
                                      <MinusCircle size={26} />
                                  </button>

                                  <button
                                      className="bg-transparent border-0 text-reset rc-image-preview-operations-operation rc-image-preview-operations-operation-zoomOut"
                                      onClick={onZoomIn}>
                                      <PlusCircle size={26} />
                                  </button>
                              </div>
                          )
                      }
                    : () => null,
                imageRender: checkFileTypeFromUrl(dataUrl, IS_TYPE_FILE_PDF)
                    ? () => {
                          return (
                              <IframeLayout detail={dataFile} dataBy={dataBy} />
                          )
                      }
                    : null,
            }}>
            <div
                className={joinClassNameHelper(
                    'position-relative overflow-hidden b-rad-8',
                    classNameWidth,
                    isPreviewUseBorder && 'border border-neutral-400',
                )}>
                {children ? (
                    <div
                        className={classNameImagePreview}
                        onClick={() => _handleShowPreviewFile()}>
                        {children}
                    </div>
                ) : (
                    <div
                        className="wp-img-preview"
                        onClick={() => _handleShowPreviewFile()}>
                        <HoverZoom />

                        <Image
                            src={!isImage ? IconPDF : dataUrl}
                            alt="Preview File"
                            fallback={ImgGeneralDefault}
                            className="data-img data-img-contain"
                        />
                    </div>
                )}

                {isShowBtnRemove ? (
                    <BtnCircleRemove
                        className="btn-icon-remove-top-right z-index-999"
                        actions={{
                            remove: actions.remove,
                        }}
                    />
                ) : null}
            </div>
        </Image.PreviewGroup>
    )
}

export default PreviewFileModalLogic
