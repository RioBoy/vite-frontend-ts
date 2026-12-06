import {
    useState,
    useEffect,
    useRef,
    useId,
    FC,
    ChangeEvent,
    ClipboardEvent,
} from 'react'
import Image from 'rc-image'
import { isArray, isEmpty, isFunction, isObject } from 'lodash'
import {
    ChevronLeft,
    ChevronRight,
    MinusCircle,
    PlusCircle,
    X,
} from 'react-feather'
import { Eye, Trash } from 'iconsax-react'
import { useHookContextForm } from '@/context/Form.context'
import useComponentInputConfigHook from '@/hook/base/useComponentInputConfig.hook'
import { eventUploadFile } from '@/helper/actionEvent.helper'
import { notifyError } from '@/helper/base/notifyGeneral.helper'
import IconPDF from '@/asset/image/icon/flat-pdf-icon.svg'
import IconWORD from '@/asset/image/icon/flat-doc-icon.png'
import IconEXCEL from '@/asset/image/icon/flat-xls-icon.png'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import ImgGeneralDefaultBig from '@/asset/image/default/general-default-big.svg'
import {
    checkFileTypeFromUrl,
    IS_TYPE_FILE_EXCEL,
    IS_TYPE_FILE_PDF,
    IS_TYPE_FILE_WORD,
} from '@/config/objectList.config'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import actionModal from '@/helper/base/actionModal.helper'
import { formatFileSize } from '@/helper/fileUpload.helper'
import { MDGeneralPreviewFile } from '@/config/modal.config'
import { isUrlImage, isUrlPDF } from '@/config/storage.config'
import PreviewFileLink from '@/component/_customDev/PreviewFileLink'
import HoverZoom from '@/component/general/HoverZoom'
import { BtnCircleRemove, BtnPrimary } from '@/component/general/Button'
import IconBase from '@/component/general/IconBase'
import {
    FileType,
    FormUploadFileIframeProps,
    FormUploadFileProps,
    LayoutImageAndDocumentProps,
} from './type/componentForm.type'

const _handleRenderIcon = (
    dataPreview: object | any = {},
    dataPreviewBy: string = 'url',
) => {
    const fileUrl = dataPreview[dataPreviewBy] || ''

    const isBase64 = fileUrl.startsWith('data:')
    const isImage = isBase64
        ? fileUrl.startsWith('data:image/')
        : !(
              checkFileTypeFromUrl(fileUrl, IS_TYPE_FILE_PDF) ||
              checkFileTypeFromUrl(fileUrl, IS_TYPE_FILE_WORD) ||
              checkFileTypeFromUrl(fileUrl, IS_TYPE_FILE_EXCEL)
          )

    return isImage
        ? fileUrl
        : isBase64 && fileUrl.includes('application/pdf')
        ? IconPDF
        : isBase64 && fileUrl.includes('application/msword')
        ? IconWORD
        : isBase64 && fileUrl.includes('application/vnd.ms-excel')
        ? IconEXCEL
        : checkFileTypeFromUrl(fileUrl, IS_TYPE_FILE_PDF)
        ? IconPDF
        : checkFileTypeFromUrl(fileUrl, IS_TYPE_FILE_WORD)
        ? IconWORD
        : checkFileTypeFromUrl(fileUrl, IS_TYPE_FILE_EXCEL)
        ? IconEXCEL
        : null
}

const LayoutImage: FC<LayoutImageAndDocumentProps> = ({
    dataImage,
    dataPreviewBy = 'url',
    passIndex,
    classNameLayoutImage = '',
    actions = {
        previewDetail: () => {},
        remove: () => {},
    },
}) => {
    return (
        <div
            className={joinClassNameHelper(
                'position-relative overflow-hidden border border-neutral-400 b-rad-8 mt-2',
                classNameLayoutImage,
            )}>
            <div
                className="wp-img-preview"
                onClick={() => actions.previewDetail?.(true, passIndex)}>
                <HoverZoom />

                <Image
                    src={_handleRenderIcon(dataImage, dataPreviewBy)}
                    alt={dataImage?.name || ''}
                    fallback={ImgGeneralDefault}
                    className="data-img data-img-contain"
                />
            </div>

            <BtnCircleRemove
                className="btn-icon-remove-top-right z-index-999"
                actions={{
                    remove: () => actions.remove(passIndex),
                }}
            />
        </div>
    )
}

const LayoutDocument: FC<LayoutImageAndDocumentProps> = ({
    dataDocument,
    dataPreviewBy = 'url',
    passIndex,
    idInput = '',
    actions = {
        remove: () => {},
    },
}) => {
    const modalPreviewFileId = MDGeneralPreviewFile + idInput + passIndex

    const _handleOpenPreview = () => {
        actionModal(modalPreviewFileId)
    }

    const isImageOrPDFDocument =
        isUrlImage(dataDocument?.[dataPreviewBy]) ||
        isUrlPDF(dataDocument?.[dataPreviewBy])

    return (
        <div className="box-preview-file mt-2">
            <PreviewFileLink
                modalId={modalPreviewFileId}
                url={dataDocument?.[dataPreviewBy] || ''}
                modalTitle={dataDocument?.name || ''}>
                <div className="data-icon hover-opacity-75">
                    <Image
                        src={_handleRenderIcon(dataDocument, dataPreviewBy)}
                        alt={dataDocument?.name || ''}
                        fallback={ImgGeneralDefault}
                        className="object-fit-contain"
                        preview={false}
                    />
                </div>
            </PreviewFileLink>

            <div className="wp-content-file overflow-hidden">
                <div className="data-info">
                    <p className="text-neutral-100 mb-0 title">
                        {dataDocument.name}
                    </p>

                    {dataDocument.size ? (
                        <p className="fs-12 text-neutral-400 mb-0">
                            {formatFileSize(dataDocument.size)}
                        </p>
                    ) : null}
                </div>

                <div className="data-action">
                    {isImageOrPDFDocument ? (
                        <button
                            type="button"
                            className="btn btn-sm text-blue-300 p-0 mt-0 me-3"
                            onClick={_handleOpenPreview}>
                            <IconBase icon={Eye} variant="Bold" size="18" />
                        </button>
                    ) : null}

                    <button
                        type="button"
                        className="btn btn-sm text-danger-200 p-0 mt-0"
                        onClick={() => actions.remove(passIndex)}>
                        <IconBase icon={Trash} variant="Bold" size="16" />
                    </button>
                </div>
            </div>
        </div>
    )
}

const FormUploadFileIframe: FC<FormUploadFileIframeProps> = ({
    detail,
    dataBy,
}) => (
    <object data={detail[dataBy]} className="preview-file-frame">
        <iframe
            id="iframe-preview-efaktur"
            src={detail[dataBy]}
            className="preview-file-frame"
        />
    </object>
)

const FormUploadFile: FC<FormUploadFileProps> = (props) => {
    const uniqueId = useId()
    const ctx = useHookContextForm()

    const { dataValue } = useComponentInputConfigHook(
        ctx,
        props?.actions?.onChange || null,
        props.name,
        props.value,
    )

    const {
        label = '',
        subTitle = 'Webp, JPG, PNG, & JPEG',
        id = '',
        required = false,
        isMulti = false,
        isGeneralFile = false,
        accept = 'image/*',
        accepts = ['image/*'],
        placeholder = '',
        urlFiles = [],
        maxSize = 10240000,
        actions = {
            onChange: () => {},
            handleDataFiles: null,
        },
        nameFileDefault = '',

        renderLayout = null,
        renderConfig = {},
        isPreview = true,
        isEdit = false,

        isResetList = false,

        isUseHook = true,

        dataPreviewBy = 'url',
        classNameLayoutImage = '',
    } = props

    const idInput = id || uniqueId
    const idAreaUpload = props.idAreaUpload || uniqueId
    const idBtnPaste = props.idBtnPaste || uniqueId + '-paste'
    const idPreview = props.name + '-preview-' + uniqueId

    const refInputFile = useRef(null)
    const refDragArea = useRef(null)

    const [previewFiles, setPreviewFiles] = useState([])

    // Handle Preview in Modal Start
    const [visible, setVisible] = useState(false)
    const [current, setCurrent] = useState(0)

    const _handlePreviewDetailImage = (
        isOpen: boolean = true,
        index: number = 0,
    ) => {
        setVisible(isOpen)
        setCurrent(index)
    }

    const _handleOnChange = (index: any) => {
        _handlePreviewDetailImage(true, index)
    }

    // Handle Preview in Modal End

    const _handleChange = (files: any[] = []) => {
        if (!isEmpty(ctx.__value) && isUseHook) {
            ctx.__handleChange(props.name, isMulti ? files : files[0])
        } else {
            actions.onChange(props.name, isMulti ? files : files[0])
        }
    }

    const _handleConvertToFile = (files: FileType[] = []) => {
        const max = isMulti ? files.length : 1
        const containerNewFiles: any[] = []

        const handleFileLoad = (
            e: ProgressEvent<FileReader>,
            file: FileType,
        ) => {
            const dataFile = {
                [dataPreviewBy]: e.target?.result,
                name: file.name,
                size: file.size || '',
                type: file.type || '',
            }

            containerNewFiles.push(dataFile)

            if (containerNewFiles.length === max && isMulti) {
                if (!isPreview && actions.handleDataFiles) {
                    actions.handleDataFiles(containerNewFiles)
                } else {
                    setPreviewFiles((oldPreviewFiles) => [
                        ...oldPreviewFiles,
                        ...containerNewFiles,
                    ])
                }
            } else if (!isMulti) {
                if (!isPreview && actions.handleDataFiles) {
                    actions.handleDataFiles(dataFile)
                } else {
                    setPreviewFiles([dataFile])
                }
            }
        }

        files.forEach((file, i) => {
            if (file instanceof Blob) {
                const reader = new FileReader()
                reader.onload = (e) => handleFileLoad(e, file)
                reader.readAsDataURL(file)
            } else {
                console.error(`Invalid file type at index ${i}:`, file)
            }
        })
    }

    const _handleUploadFile = async (
        event: ChangeEvent<HTMLInputElement> | DragEvent,
    ) => {
        const {
            name,
            files = [],
            filesOverSize = [],
        } = eventUploadFile(event, maxSize)

        if (filesOverSize.length > 0) {
            console.warn(
                'Some files are over the size limit and were not processed:',
                filesOverSize,
            )
        }

        if (files.length > 0) {
            await _handleConvertToFile(files)
            await _handleChange(files)
        } else {
            console.warn('No valid files to process.')
        }
    }

    const _handleDragDrop = () => {
        const dragArea = refDragArea.current

        dragArea.addEventListener('dragover', (e) => {
            console.log('dragover')
            dragArea.classList.add('drop-active')
        })

        refDragArea.current.addEventListener('dragleave', () => {
            dragArea.classList.remove('drop-active')
        })

        refDragArea.current.addEventListener('drop', (event) => {
            event.stopPropagation()
            event.preventDefault()

            const dataFilesDrop = event.dataTransfer.files[0]
            const typeFile = dataFilesDrop.type

            console.log('typeFile: ', typeFile)

            const fileReader = new FileReader()

            fileReader.onload = () => {
                const fileURL = fileReader.result

                setPreviewFiles([fileURL])
            }

            fileReader.readAsDataURL(dataFilesDrop)
        })
    }

    const _handleOnPaste = async (event: ClipboardEvent<HTMLDivElement>) => {
        event.preventDefault()

        const files =
            event.clipboardData?.files ||
            event.clipboardData?.getData('File') ||
            []

        if (files.length) {
            const items = event.clipboardData.items
            const dataAllFiles = []
            const filesOverSize: string[] = []

            for (const item of items) {
                if (item.kind === 'file') {
                    const file = item.getAsFile()
                    if (file) {
                        if (file.size <= maxSize) {
                            dataAllFiles.push(file)
                        } else {
                            filesOverSize.push(file.name)
                            notifyError(`Size file ${file.name} <b>> 10MB</b>`)
                        }
                    }
                }
            }

            if (dataAllFiles.length) {
                await _handleConvertToFile(dataAllFiles)
                await _handleChange(dataAllFiles)
            }
        }
    }

    const _handleRemove = (index: number = -1) => {
        const newPreviewFiles = [...previewFiles]

        let removeDataValue = []

        if (index > -1) {
            newPreviewFiles.splice(index, 1)
            setPreviewFiles(newPreviewFiles)

            if (isArray(dataValue)) {
                removeDataValue = [...dataValue]
                removeDataValue.splice(index, 1)
            } else {
                removeDataValue = ['']
            }

            _handleChange(removeDataValue)
        }
    }

    useEffect(() => {
        if (isResetList) {
            setPreviewFiles([])
        }
    }, [dataValue])

    useEffect(() => {
        if (!isEmpty(dataValue)) {
            const dataFiles = isArray(dataValue)
                ? dataValue.map((vm) => {
                      if (isObject(vm)) {
                          return { ...vm }
                      }

                      return { [dataPreviewBy]: vm, name: '' }
                  })
                : isObject(dataValue)
                ? [{ ...dataValue }]
                : [
                      {
                          [dataPreviewBy]: dataValue,
                          name: nameFileDefault || '',
                          size: '',
                          type: '',
                      },
                  ]

            setPreviewFiles(dataFiles)
        }

        _handleDragDrop()
    }, [dataValue])

    const conditionSingleUpload = !isMulti && previewFiles.length

    const LayoutCustom = ({ data, more }: { data: any; more: any }) => {
        return props.renderLayout(data, more, renderConfig)
    }

    return (
        <>
            <div
                className={joinClassNameHelper(
                    'form-group form-upload-file-area',
                    props.className,
                )}>
                {label ? (
                    <label htmlFor={idInput} className="form-label">
                        {label}
                        <span className="text-danger-200 fs-16">
                            {required ? '*' : ''}
                        </span>
                    </label>
                ) : null}

                <input
                    accept={accept}
                    ref={refInputFile}
                    id={idInput}
                    type="file"
                    name={props.name}
                    onChange={_handleUploadFile}
                    className="d-none"
                    value=""
                    multiple={isMulti}
                />

                <div
                    ref={refDragArea}
                    className={joinClassNameHelper(
                        'area-upload',
                        conditionSingleUpload ? 'd-none' : '',
                    )}
                    onPaste={_handleOnPaste}
                    id={idAreaUpload}>
                    <div className="text-center">
                        <p className="fs-16 fw-400 text-neutral-200 mb-1">
                            Area Paste File
                        </p>

                        {subTitle ? (
                            <p className="fs-12 text-neutral-400">{subTitle}</p>
                        ) : null}
                    </div>

                    <div className="d-flex w-100 justify-content-center">
                        <BtnPrimary
                            className="btn-sm mx-1"
                            type="button"
                            onClick={() => refInputFile.current.click()}>
                            Browse
                        </BtnPrimary>
                    </div>
                </div>

                {!isEmpty(previewFiles) ? (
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
                            toolbarRender: !IS_TYPE_FILE_PDF(
                                previewFiles[current]?.type,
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
                                previewFiles[current]?.type,
                            )
                                ? () => {
                                      return (
                                          <FormUploadFileIframe
                                              detail={
                                                  previewFiles[current] || {}
                                              }
                                              dataBy={dataPreviewBy}
                                          />
                                      )
                                  }
                                : null,
                        }}
                        fallback={ImgGeneralDefaultBig}>
                        {isPreview ? (
                            conditionSingleUpload ? (
                                isGeneralFile ? (
                                    <LayoutDocument
                                        dataDocument={previewFiles[0]}
                                        dataPreviewBy={dataPreviewBy}
                                        passIndex={0}
                                        idInput={idInput}
                                        actions={{
                                            remove: _handleRemove,
                                        }}
                                    />
                                ) : (
                                    <LayoutImage
                                        dataImage={previewFiles[0]}
                                        dataPreviewBy={dataPreviewBy}
                                        passIndex={0}
                                        classNameLayoutImage={
                                            classNameLayoutImage
                                        }
                                        actions={{
                                            previewDetail:
                                                _handlePreviewDetailImage,
                                            remove: _handleRemove,
                                        }}
                                    />
                                )
                            ) : isMulti && previewFiles.length ? (
                                previewFiles.map((vm, index) => {
                                    return (
                                        <div className="mt-4" key={index}>
                                            {isFunction(props.renderLayout) ? (
                                                <LayoutCustom
                                                    data={vm}
                                                    more={{
                                                        index: index,
                                                        remove: () =>
                                                            _handleRemove(
                                                                index,
                                                            ),
                                                    }}
                                                />
                                            ) : isGeneralFile ? (
                                                <LayoutDocument
                                                    dataDocument={vm}
                                                    dataPreviewBy={
                                                        dataPreviewBy
                                                    }
                                                    passIndex={index}
                                                    idInput={idInput}
                                                    actions={{
                                                        remove: _handleRemove,
                                                    }}
                                                />
                                            ) : (
                                                <LayoutImage
                                                    dataImage={vm}
                                                    dataPreviewBy={
                                                        dataPreviewBy
                                                    }
                                                    passIndex={index}
                                                    classNameLayoutImage={
                                                        classNameLayoutImage
                                                    }
                                                    actions={{
                                                        previewDetail:
                                                            _handlePreviewDetailImage,
                                                        remove: _handleRemove,
                                                    }}
                                                />
                                            )}
                                        </div>
                                    )
                                })
                            ) : null
                        ) : null}
                    </Image.PreviewGroup>
                ) : null}
            </div>
        </>
    )
}

export default FormUploadFile
