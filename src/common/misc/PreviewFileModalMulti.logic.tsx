import { Children, FC, useId, useState } from 'react'
import Image from 'rc-image'
import { isEmpty } from 'lodash'
import {
    ChevronLeft,
    ChevronRight,
    MinusCircle,
    PlusCircle,
    X,
} from 'react-feather'
import IconPDF from '@/asset/image/icon/flat-pdf-icon.svg'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import ImgGeneralDefaultBig from '@/asset/image/default/general-default-big.svg'
import { NotAvailable } from '@/component/general/TextDefault'
import {
    checkFileTypeFromUrl,
    IS_TYPE_FILE_PDF,
    objectListDetail,
} from '@/config/objectList.config'
import HoverZoom from '@/component/general/HoverZoom'
import VerticalDataPreview from '@/component/general/VerticalDataPreview'
import TextMoreLess from '@/component/general/TextMoreLess'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    IframeLayoutProps,
    PreviewFileBase,
    PreviewFileModalMultiLogicProps,
} from './type/misc.type'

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

const PreviewFileModalMultiLogic = <T extends PreviewFileBase>({
    dataFiles = [],
    dataBy = 'file',

    isUseDefaultDesc = true,
    contentDesc = null,

    externalContent = null,

    className = '',
    classNameColumnPreview = 'col-md-4',
    classNameImagePreview = '',
    children = null,
}: PreviewFileModalMultiLogicProps<T>) => {
    const [visible, setVisible] = useState<boolean>(false)
    const [current, setCurrent] = useState<number>(0)

    const _handlePreviewDetailImage = (
        isOpen: boolean = true,
        index: number = 0,
    ) => {
        setVisible(isOpen)
        setCurrent(index)
    }

    const _handleOnChange = (index: number) => {
        _handlePreviewDetailImage(true, index)
    }

    return (
        <>
            {isEmpty(dataFiles) ? (
                <NotAvailable />
            ) : (
                <Image.PreviewGroup
                    preview={{
                        icons: {
                            close: <X size={18} />,
                            left: <ChevronLeft size={26} />,
                            right: <ChevronRight size={26} />,
                        },
                        visible,
                        current,
                        onVisibleChange: (value) =>
                            _handlePreviewDetailImage(value),
                        onChange: (index) => _handleOnChange(index),
                        toolbarRender: !checkFileTypeFromUrl(
                            String(dataFiles[current][dataBy]),
                            IS_TYPE_FILE_PDF,
                        )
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
                        imageRender: checkFileTypeFromUrl(
                            String(dataFiles[current][dataBy]),
                            IS_TYPE_FILE_PDF,
                        )
                            ? () => {
                                  return (
                                      <IframeLayout
                                          key={current}
                                          index={current}
                                          detail={dataFiles[current] || {}}
                                          dataBy={String(dataBy)}
                                      />
                                  )
                              }
                            : null,
                    }}
                    fallback={ImgGeneralDefaultBig}>
                    <div className={joinClassNameHelper('row g-3', className)}>
                        {children
                            ? Children.map(children, (child, index) => (
                                  <div
                                      className={classNameColumnPreview}
                                      key={index}>
                                      <div
                                          className={classNameImagePreview}
                                          onClick={() =>
                                              _handlePreviewDetailImage(
                                                  true,
                                                  index,
                                              )
                                          }>
                                          {child}
                                      </div>
                                  </div>
                              ))
                            : dataFiles.map((vm, index) => {
                                  const isImage = !checkFileTypeFromUrl(
                                      String(vm[dataBy]),
                                      IS_TYPE_FILE_PDF,
                                  )

                                  return (
                                      <div
                                          className={classNameColumnPreview}
                                          key={index}>
                                          <div className="card overflow-hidden border-neutral-400 mb-0">
                                              <div
                                                  className="wrap-img-document use-h-120"
                                                  onClick={() =>
                                                      _handlePreviewDetailImage(
                                                          true,
                                                          index,
                                                      )
                                                  }>
                                                  <HoverZoom />

                                                  <Image
                                                      src={
                                                          !isImage
                                                              ? IconPDF
                                                              : String(
                                                                    vm[dataBy],
                                                                )
                                                      }
                                                      alt={vm?.name || ''}
                                                      fallback={
                                                          ImgGeneralDefault
                                                      }
                                                      className="data-img data-img-min-h-200"
                                                  />
                                              </div>

                                              {externalContent ? (
                                                  externalContent(vm, index)
                                              ) : (
                                                  <VerticalDataPreview
                                                      className="p-3"
                                                      {...objectListDetail(
                                                          'Description',
                                                          !isUseDefaultDesc &&
                                                              contentDesc ? (
                                                              contentDesc(
                                                                  vm,
                                                                  index,
                                                              )
                                                          ) : (
                                                              <TextMoreLess
                                                                  text={
                                                                      vm.description ||
                                                                      '-'
                                                                  }
                                                              />
                                                          ),
                                                      )}
                                                  />
                                              )}
                                          </div>
                                      </div>
                                  )
                              })}
                    </div>
                </Image.PreviewGroup>
            )}
        </>
    )
}

export default PreviewFileModalMultiLogic
