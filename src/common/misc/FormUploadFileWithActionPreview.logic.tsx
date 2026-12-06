import { useState, useId, FC } from 'react'
import Image from 'rc-image'
import { isEmpty } from 'lodash'
import {
    ChevronLeft,
    ChevronRight,
    MinusCircle,
    PlusCircle,
    X,
} from 'react-feather'
import FormUploadFile from '@/component/form/FormUploadFile'
import {
    checkFileTypeFromUrl,
    IS_FILE_WORD_OR_EXCEL,
    IS_FILE_WORD_OR_EXCEL_OR_PDF,
    IS_TYPE_FILE_EXCEL,
    IS_TYPE_FILE_PDF,
    IS_TYPE_FILE_WORD,
    sortFileFromImageToPDF,
} from '@/config/objectList.config'
import IconPDF from '@/asset/image/icon/flat-pdf-icon.svg'
import IconWORD from '@/asset/image/icon/flat-doc-icon.png'
import IconEXCEL from '@/asset/image/icon/flat-xls-icon.png'
import ImgGeneralDefault from '@/asset/image/default/general-default.svg'
import ImgGeneralDefaultBig from '@/asset/image/default/general-default-big.svg'
import HoverZoom from '@/component/general/HoverZoom'
import { BtnCircleRemove } from '@/component/general/Button'
import { useHookContextForm, WrapFormContext } from '@/context/Form.context'
import FormTextArea from '@/component/form/FormTextArea'
import SelectOption from '@/component/form/SelectOption'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { objectSelectOptionFormUploadFile } from '@/config/objectData.config'
import FormInput from '@/component/form/FormInput'
import { FormUploadFileWithActionPreviewLogicProps } from './type/misc.type'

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

const FormUploadFileWithActionPreviewLogic: FC<
    FormUploadFileWithActionPreviewLogicProps
> = (props) => {
    const uniqueId = useId()

    const {
        __actions = {
            handleAddFiles: () => {},
            handleSetDataFiles: () => {},
            handleRemoveDataFile: () => {},
            handleArrChange: () => {},
        },
    } = useHookContextForm()

    const {
        id = '',
        formName = 'attachments',
        dataBy = 'url',
        dataTypeBy = 'type',

        isUseIndex = true,

        required = false,
        isUseDefaultLabel = true,
        isCardUseOverflowHidden = true,

        dataFiles = [],
        formRequest = {},

        isUseInputText = false,
        labelInputText = 'Number',
        nameInputText = 'number',
        placeholderInputText = 'e.g 812345678901',

        isUseInputDesc = true,
        labelInputDesc = 'Description',
        nameInputDesc = 'description',
        placeholderInputDesc = 'e.g Description about attachment',

        isUseSelectOption = false,
        labelSelectOption = 'Type',
        selectOptions = [
            objectSelectOptionFormUploadFile('typeId', 'Select Type', []),
        ],

        isEdit = false,
        isMulti = true,
        classNameRowImg = '',
        columnSizeImg = 'col-md-4',
    } = props

    const idInput = id || uniqueId

    const [visible, setVisible] = useState(false)
    const [current, setCurrent] = useState(0)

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

    const _handleRenderIcon = (dataPreview: object = {}) => {
        const fileUrl = dataPreview[dataBy] || ''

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

    const flowElements = [
        isUseInputText && 'inputText',
        isUseSelectOption && !isEmpty(selectOptions) && 'selectOption',
        isUseInputDesc && 'inputDesc',
    ].filter(Boolean)

    const lastElement = flowElements[flowElements.length - 1]

    const spacingInput = (key: string) => ({
        'mt-3': true,
        'mb-3': lastElement === key,
        'mb-0': lastElement !== key,
    })

    return (
        <>
            {!isUseDefaultLabel ? (
                <label htmlFor={idInput} className="form-label">
                    {props.label}
                    <span className="text-danger-200 fs-16">
                        {required ? '*' : ''}
                    </span>
                </label>
            ) : null}

            {(!isMulti && isEmpty(dataFiles)) || isMulti ? (
                <FormUploadFile
                    label={isUseDefaultLabel ? props.label : ''}
                    name={formName}
                    accept={props.accept}
                    subTitle={props.subTitle}
                    classNameLabel="fs-16"
                    required={required}
                    dataPreviewBy={dataBy}
                    isMulti={isMulti}
                    isPreview={false}
                    isUseHook={false}
                    actions={{
                        onChange: (name, newFiles) =>
                            __actions.handleAddFiles(newFiles),
                        handleDataFiles: (newDataFiles) =>
                            __actions.handleSetDataFiles(newDataFiles),
                    }}
                />
            ) : null}

            {!isEmpty(dataFiles) ? (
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
                        toolbarRender: !IS_FILE_WORD_OR_EXCEL_OR_PDF(
                            !dataFiles[current]?.[dataBy]?.startsWith('data:')
                                ? dataFiles[current]?.[dataTypeBy]
                                : dataFiles[current]?.type,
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
                            !dataFiles[current]?.[dataBy]?.startsWith('data:')
                                ? dataFiles[current]?.[dataTypeBy]
                                : dataFiles[current]?.type,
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
                                  !dataFiles[current]?.[dataBy]?.startsWith(
                                      'data:',
                                  )
                                      ? dataFiles[current]?.[dataTypeBy]
                                      : dataFiles[current]?.type,
                              )
                            ? () => {
                                  return (
                                      <>
                                          <img
                                              className="rc-image-preview-img"
                                              src={
                                                  IS_TYPE_FILE_WORD(
                                                      !dataFiles[current]?.[
                                                          dataBy
                                                      ]?.startsWith('data:')
                                                          ? dataFiles[
                                                                current
                                                            ]?.[dataTypeBy]
                                                          : dataFiles[current]
                                                                ?.type,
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
                                              href={
                                                  dataFiles[current]?.[dataBy]
                                              }>
                                              Download File
                                          </a>
                                      </>
                                  )
                              }
                            : null,
                    }}
                    fallback={ImgGeneralDefaultBig}>
                    <div
                        className={joinClassNameHelper('row', classNameRowImg)}>
                        {sortFileFromImageToPDF({ data: dataFiles }).map(
                            (vm, index) => {
                                if (vm?.deleted) return null

                                return (
                                    <div
                                        className={joinClassNameHelper(
                                            'mb-4',
                                            columnSizeImg,
                                        )}
                                        key={index}>
                                        <div
                                            className={joinClassNameHelper(
                                                'card border-neutral-400 h-100 b-rad-4',
                                                {
                                                    'overflow-hidden':
                                                        isCardUseOverflowHidden,
                                                },
                                            )}>
                                            <div
                                                className={joinClassNameHelper(
                                                    'wrap-img-document rounded-0',
                                                    !isUseInputDesc
                                                        ? 'border-bottom-0'
                                                        : '',
                                                )}
                                                onClick={() =>
                                                    _handlePreviewDetailImage(
                                                        true,
                                                        index,
                                                    )
                                                }>
                                                <HoverZoom />

                                                <Image
                                                    src={_handleRenderIcon(vm)}
                                                    alt={vm?.name || ''}
                                                    fallback={ImgGeneralDefault}
                                                    className="data-img data-img-contain"
                                                />

                                                <BtnCircleRemove
                                                    className="btn-icon-remove-top-right z-index-999"
                                                    actions={{
                                                        remove: (e) => {
                                                            e.stopPropagation()
                                                            __actions.handleRemoveDataFile(
                                                                index,
                                                                vm?.id || '',
                                                            )
                                                        },
                                                    }}
                                                />
                                            </div>

                                            {isUseInputText ||
                                            isUseInputDesc ||
                                            isUseSelectOption ? (
                                                <WrapFormContext
                                                    formRequest={
                                                        formRequest[formName][
                                                            index
                                                        ] || {}
                                                    }
                                                    key={index}
                                                    actions={{
                                                        change: (name, value) =>
                                                            __actions.handleArrChange(
                                                                isUseIndex
                                                                    ? index
                                                                    : vm.id,
                                                                name,
                                                                value,
                                                                formName,
                                                            ),
                                                    }}>
                                                    {isUseInputText ? (
                                                        <FormInput
                                                            label={
                                                                labelInputText
                                                            }
                                                            name={nameInputText}
                                                            placeholder={
                                                                placeholderInputText
                                                            }
                                                            className={joinClassNameHelper(
                                                                'px-2',
                                                                spacingInput(
                                                                    'inputText',
                                                                ),
                                                            )}
                                                        />
                                                    ) : null}

                                                    {isUseSelectOption
                                                        ? !isEmpty(
                                                              selectOptions,
                                                          )
                                                            ? selectOptions.map(
                                                                  (
                                                                      opt,
                                                                      idxOpt,
                                                                  ) => {
                                                                      return (
                                                                          <SelectOption
                                                                              label={
                                                                                  labelSelectOption
                                                                              }
                                                                              key={
                                                                                  idxOpt
                                                                              }
                                                                              name={
                                                                                  opt.name
                                                                              }
                                                                              placeholder={
                                                                                  opt.placeholder
                                                                              }
                                                                              value={
                                                                                  opt.options?.filter(
                                                                                      (
                                                                                          e,
                                                                                      ) =>
                                                                                          e.value ===
                                                                                          formRequest[
                                                                                              formName
                                                                                          ][
                                                                                              index
                                                                                          ]?.[
                                                                                              opt
                                                                                                  .name
                                                                                          ],
                                                                                  ) ||
                                                                                  ''
                                                                              }
                                                                              onChange={(
                                                                                  data,
                                                                              ) =>
                                                                                  __actions.handleArrChange(
                                                                                      isUseIndex
                                                                                          ? index
                                                                                          : vm.id,
                                                                                      opt.name,
                                                                                      data?.value ||
                                                                                          '',
                                                                                      formName,
                                                                                  )
                                                                              }
                                                                              options={
                                                                                  opt.options
                                                                              }
                                                                              isClearable
                                                                              className={joinClassNameHelper(
                                                                                  'px-2',
                                                                                  spacingInput(
                                                                                      'selectOption',
                                                                                  ),
                                                                              )}
                                                                          />
                                                                      )
                                                                  },
                                                              )
                                                            : null
                                                        : null}

                                                    {isUseInputDesc ? (
                                                        <FormTextArea
                                                            label={
                                                                labelInputDesc
                                                            }
                                                            name={nameInputDesc}
                                                            placeholder={
                                                                placeholderInputDesc
                                                            }
                                                            className={joinClassNameHelper(
                                                                'px-2',
                                                                spacingInput(
                                                                    'inputDesc',
                                                                ),
                                                            )}
                                                        />
                                                    ) : null}
                                                </WrapFormContext>
                                            ) : null}
                                        </div>
                                    </div>
                                )
                            },
                        )}
                    </div>
                </Image.PreviewGroup>
            ) : null}
        </>
    )
}

export default FormUploadFileWithActionPreviewLogic
