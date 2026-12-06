import { useState, useEffect, FC, useId } from 'react'
import Image from 'rc-image'
import { isEmpty } from 'lodash'
import {
    ChevronLeft,
    ChevronRight,
    MinusCircle,
    PlusCircle,
    X,
} from 'react-feather'
import {
    IS_FILE_WORD_OR_EXCEL,
    IS_FILE_WORD_OR_EXCEL_OR_PDF,
    IS_TYPE_FILE_EXCEL,
    IS_TYPE_FILE_PDF,
    IS_TYPE_FILE_WORD,
} from '@/config/objectList.config'
import IconPDF from '@/asset/image/icon/flat-pdf-icon.svg'
import IconWORD from '@/asset/image/icon/flat-doc-icon.png'
import IconEXCEL from '@/asset/image/icon/flat-xls-icon.png'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import ImgGeneralDefaultBig from '@/asset/image/default/general-default-big.svg'
import { PreviewFileModalWithActionButtonLogicProps } from './type/misc.type'

const IframeLayout = ({ detail, dataBy, index }) => {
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

const PreviewFileModalWithActionButtonLogic: FC<
    PreviewFileModalWithActionButtonLogicProps
> = ({
    dataBy = 'url',
    dataTypeBy = 'type',
    isShowFile = false,
    dataFiles = [],
    actions = {
        toggleModal: () => {},
    },
}) => {
    const [visible, setVisible] = useState(false)
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        if (!isEmpty(dataFiles) && isShowFile) {
            setVisible(true)
        }
    }, [dataFiles])

    useEffect(() => {
        if (!visible) {
            actions.toggleModal({})
            setCurrent(0)
        }
    }, [visible])

    return (
        <>
            <Image.PreviewGroup
                preview={{
                    icons: {
                        close: <X size={18} />,
                        left: <ChevronLeft size={26} />,
                        right: <ChevronRight size={26} />,
                    },
                    visible,
                    current,
                    onVisibleChange: (value) => setVisible(value),
                    // onVisibleChange: (value) => setVisible(false),
                    onChange: (index) => setCurrent(index),
                    toolbarRender: !IS_FILE_WORD_OR_EXCEL_OR_PDF(
                        dataFiles[current]?.[dataTypeBy],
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
                    imageRender: IS_TYPE_FILE_PDF(
                        dataFiles[current]?.[dataTypeBy],
                    )
                        ? () => {
                              return (
                                  <IframeLayout
                                      key={current}
                                      index={current}
                                      detail={dataFiles[current] || {}}
                                      dataBy={dataBy}
                                  />
                              )
                          }
                        : IS_FILE_WORD_OR_EXCEL(
                              dataFiles[current]?.[dataTypeBy],
                          )
                        ? () => {
                              return (
                                  <>
                                      <img
                                          className="rc-image-preview-img"
                                          src={
                                              IS_TYPE_FILE_WORD(
                                                  dataFiles[current]?.[
                                                      dataTypeBy
                                                  ],
                                              )
                                                  ? IconWORD
                                                  : IconEXCEL
                                          }
                                          alt="Preview File"
                                      />

                                      <a
                                          className="btn btn-gray-700 text-white-full mt-3 mb-0"
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          onClick={(e) => {
                                              e.stopPropagation()
                                          }}
                                          href={dataFiles[current]?.[dataBy]}>
                                          Download File
                                      </a>
                                  </>
                              )
                          }
                        : null,
                }}
                items={dataFiles.map((vm, index) => ({
                    src: IS_TYPE_FILE_WORD(vm?.[dataTypeBy])
                        ? IconWORD
                        : IS_TYPE_FILE_EXCEL(vm?.[dataTypeBy])
                        ? IconEXCEL
                        : vm[dataBy],
                    fallback: IS_TYPE_FILE_PDF(vm?.[dataTypeBy])
                        ? IconPDF
                        : ImgGeneralDefault,
                    render: IS_TYPE_FILE_PDF(vm?.[dataTypeBy])
                        ? () => (
                              <IframeLayout
                                  key={index}
                                  index={index}
                                  detail={vm}
                                  dataBy={dataBy}
                              />
                          )
                        : undefined,
                }))}
                fallback={ImgGeneralDefaultBig}
            />
        </>
    )
}

export default PreviewFileModalWithActionButtonLogic
