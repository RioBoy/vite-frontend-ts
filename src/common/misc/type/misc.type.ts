import { ChangeEvent, MouseEvent, MutableRefObject, ReactNode } from 'react'
import { ChartData, ChartOptions, Plugin } from 'chart.js'
import { FileUploadType } from '@/type/form.type'
import {
    FDBCoverageCheckDetail,
    PolesCoverageCheckDetail,
} from '@/type/network.type'

export interface BaseModalActionConfig {
    urlAPI?: (formData?: object | any) => Promise<{
        result?: Record<string, any>
        pagination?: Record<string, any>
    }>
    callBack?: (passNewData?: object | any) => void
    emptySelect?: () => void
}

// Badge Status
export type BadgeStatusType = {
    statusStyle: object | string | any
    backgroundColor: string
    color: string
}

export interface BadgeStatusProps {
    data: {
        id: string | number
        name: string
        [key: string]: any
    }
    keyName?: string
    listStyle: Record<number, BadgeStatusType>
    isTable?: boolean
    isRounded?: boolean
    className?: string
    children?: ReactNode
}

// Button Navbar Search Service Loc.
export interface ButtonNavbarSearchServiceLocProps {
    id?: string
    title?: string
    actions?: {
        handleClick?: () => void
    }
}

// Button Tooltip With Action
export type ButtonTooltipWithActionLogicProps<T> = {
    id?: string
    title?: string
    placement?: string
    className?: string

    disabled?: boolean

    dataManual: T
    isManual?: boolean

    isBtnCircle?: boolean
    isUseDefaultMargin?: boolean

    actions: {
        click: (e: MouseEvent) => void
        toggleTooltip: (id: string, data: T) => void
    }

    children: ReactNode
}

// Button With Action Copy
export interface ButtonWithActionCopyLogicProps {
    data: object | any
    copyType?: string
    parseName?: string
    className?: string
    isSmall?: boolean
    isHoverBg?: boolean
    isBgDarken?: boolean
    isCopyMap?: boolean
    isIcon?: boolean
    isUseAPI?: boolean
    customButtonChildren?: ReactNode
    configHandle?: {
        urlAPI?: () => Promise<any>
        callback?: (result: any) => void
        emptySelect?: () => void
    }
}

// Card Setting List Data
export interface CardSettingDataListProps {
    item: object | any
    titleAssign?: string
    isRemove?: boolean
    isEdit?: boolean
    extraButtonAssign?: ReactNode
    actions: {
        remove?: (data: any) => void
        toggleAddOrEdit?: (data: any) => void
        toggleAssignCategory?: (data: any) => void
    }
}

// Confirm Remove List
export interface ConfirmRemoveListLogicProps {
    id?: string
    title?: string
    message?: string
    classNameMessage?: string
    icon?: ReactNode
    configHandle?: BaseModalActionConfig
}

// Modal Confirm Logout
export interface ModalConfirmLogoutProps {
    configHandle?: {
        urlAPI: () => Promise<any>
    }
}

// Form Upload File
type SelectOptionType = {
    name: string
    placeholder: string
    options: any[]
}

export interface FormUploadFileWithActionPreviewLogicProps {
    id?: string
    label?: string
    formName?: string
    subTitle?: string
    accept?: string
    dataBy?: string
    dataTypeBy?: string
    isUseIndex?: boolean
    required?: boolean
    isUseDefaultLabel?: boolean
    isCardUseOverflowHidden?: boolean
    dataFiles: string[] | any[]
    formRequest: object | any
    actions?: {
        handleAddFiles?: (dataFiles: any) => void
        handleSetDataFiles?: (dataFiles: any) => void
        handleRemoveDataFile?: (index: any) => void
        handleArrChange?: (
            index: any,
            name: string,
            value: any,
            parent: string,
        ) => void
    }
    isUseInputText?: boolean
    labelInputText?: string
    nameInputText?: string
    placeholderInputText?: string

    isUseInputDesc?: boolean
    labelInputDesc?: string
    nameInputDesc?: string
    placeholderInputDesc?: string

    isUseSelectOption?: boolean
    labelSelectOption?: string
    selectOptions?: SelectOptionType[]

    isEdit?: boolean
    isMulti?: boolean

    classNameRowImg?: string
    columnSizeImg?: string
}

// Google Map
export interface GoogleMapLogicProps {
    lat: number
    lng: number

    className?: string

    isClearMarker?: boolean
    isDisableClickMap?: boolean

    withSearchPlace?: boolean
    withTargetMarker?: boolean

    inputLocation: (lat: number, lng: number, address?: string) => void
}

export type MarkerType = {
    lat: number
    lng: number
}

// Open Street Map
export type OpenStreetMapLogicProps = GoogleMapLogicProps & {
    withFullscreen?: boolean
    children?: ReactNode
}

export type OpenStreetMapClickHandlerProps = {
    isDisable?: boolean
    actions: {
        click: (lat: number, lng: number) => void
    }
}

export type OpenStreetMapRecenterProps = MarkerType

// Coverage Map Layer (Open Street Map)
export type CoverageMapLayerLogicProps = {
    fdbs?: FDBCoverageCheckDetail[]
    poles?: PolesCoverageCheckDetail[]
    boundaries?: number[][]

    isShowFDBs?: boolean
    isShowPoles?: boolean
    isShowBoundaries?: boolean
}

export type CoverageMarkerPopupProps = {
    data: FDBCoverageCheckDetail | PolesCoverageCheckDetail
}

// Modal With Action Form CRUD
export interface ModalActionCRUDConfig extends BaseModalActionConfig {
    urlAPIAdd?: () => Promise<{
        result?: Record<string, any>
        pagination?: Record<string, any>
    }>
    urlAPIUpdate?: () => Promise<{
        result?: Record<string, any>
        pagination?: Record<string, any>
    }>
    initialForm?: () => void
}

export interface ModalWithActionFormCRUDLogicProps {
    id: string
    title?: string
    label?: string
    name?: string
    placeholder?: string
    defaultInputType?: string
    detail?: object | any
    formRequest: object | any
    classNameModalDialog?: string
    width?: string | number
    isAdd?: boolean
    isEdit?: boolean
    isHideClose?: boolean
    isNeedAction?: boolean
    isUseDefaultInput?: boolean
    defaultInputNumberOnly?: boolean
    isCentered?: boolean
    isScrollable?: boolean
    isUseDefaultTitle?: boolean
    defaultInputOtherConfig?: object
    externalForm?: ReactNode
    actions: {
        change?: (
            name: string,
            value: any,
            event?: ChangeEvent<HTMLInputElement>,
        ) => void
        toggleModal: (selected?: object | any) => void
        other?: {
            [key: string]: any
        }
    }
    configHandle: ModalActionCRUDConfig
}

// Off Canvas With Action Form CRUD
export type OffCanvasActionCRUDConfig = ModalActionCRUDConfig

export type OffCanvasWithActionFormCRUDLogicProps = Pick<
    ModalWithActionFormCRUDLogicProps,
    | 'id'
    | 'title'
    | 'label'
    | 'name'
    | 'placeholder'
    | 'defaultInputType'
    | 'detail'
    | 'formRequest'
    | 'width'
    | 'isAdd'
    | 'isEdit'
    | 'isNeedAction'
    | 'isUseDefaultInput'
    | 'defaultInputNumberOnly'
    | 'isUseDefaultTitle'
    | 'defaultInputOtherConfig'
    | 'externalForm'
    | 'actions'
> & {
    className?: string
    classNameHeader?: string
    classNameBody?: string

    isUseEmptySelect?: boolean

    isDisabledBtn?: boolean

    isCloseAnywhere?: boolean
    isRender?: boolean

    configHandle: OffCanvasActionCRUDConfig

    classNameForm?: string

    isUseFormWrap?: boolean
}

// Preview File Modal
export type PreviewFileBase = {
    file?: string
    name?: string
    description?: string
}

export interface PreviewFileModalLogicProps {
    dataUrl: string
    dataBy?: string
    dataFile?: FileUploadType

    classNameWidth?: string
    classNameImagePreview?: string

    isPreviewUseBorder?: boolean
    isShowBtnRemove?: boolean

    actions?: {
        remove: () => void
    }
    children?: ReactNode
}

export type PreviewFileModalMultiLogicProps<T> = {
    dataFiles: T[]
    dataBy?: keyof T

    isUseDefaultDesc?: boolean
    contentDesc?: (data: T, index: number) => ReactNode

    externalContent?: (data: T, index: number) => ReactNode

    className?: string
    classNameColumnPreview?: string
    classNameImagePreview?: string
    children?: ReactNode
}

export interface IframeLayoutProps {
    detail: object | any
    dataBy: string
    index?: number
}

export interface PreviewFileModalWithActionButtonLogicProps {
    dataBy: string
    dataTypeBy: string
    isShowFile: boolean
    dataFiles: any[]
    actions: {
        toggleModal: (selected?: object | any) => void
    }
}

// Select Option Multi -> Branch Office
type BaseBranchOffice = Partial<{
    id: number
    name: string
    value: number
    label: string
}>

export interface SelectOptionMultiBranchOfficeProps {
    name?: string
    nameOfChange?: string
    branchIds: number[]
    branchOffices: BaseBranchOffice[]
    currentList?: Partial<
        BaseBranchOffice & {
            assigned: boolean
            code: string
        }
    >[]
    isUseLabel?: boolean
    isShowCheckedAll?: boolean
    isCheckedAll: boolean
    required?: boolean
    actions: {
        addOffice: (selected: Pick<BaseBranchOffice, 'value' | 'label'>) => void
        removeOffice: (branchId: string | number) => void
        checkedAll: (selected: Pick<BaseBranchOffice, 'id' | 'name'>[]) => void
    }
}

// Modal Preview File Props
export type ModalPreviewFileProps = {
    id?: string
    zIndex?: number
    url?: string
    classNameModalDialog?: string
    isImage?: boolean
    isPDF?: boolean
    isShowOriginalFile?: boolean
    isPreviewOriginalFile?: boolean
    isLoadingPreviewOriginalFile?: boolean
    actions?: {
        handleClose?: () => void
        handleDownload?: () => void
        handlePreviewOriginalFile?: () => void
    }
}

// Custom Chart Props
type BaseChartProps = {
    heightChart?: number | string
    widthChart?: number | string
    className?: string
}

export type CustomLineChartProps = BaseChartProps & {
    scrollRef?: MutableRefObject<HTMLDivElement>
    widthXLabel?: number | string
    chartData: ChartData<'line', number[], string>
    options: ChartOptions<'line'>
}

export type CustomPieChartProps = BaseChartProps & {
    chartData: ChartData<'pie', number[], string>
    options?: ChartOptions<'pie'>
}

export type CustomVerticalBarChartProps = Omit<
    CustomLineChartProps,
    'chartData' | 'options'
> & {
    chartData: ChartData<'bar', number[], string>
    options: ChartOptions<'bar'>
    plugins?: Plugin<'bar'>[]
}

// Preview File Props
export type PreviewFileProps = {
    id?: string
    url?: string
    classNameThumbnail?: string
    thumbnailStyle?: object

    isUseDefaultThumbnailImageClassName?: boolean
    classNameThumbnailImage?: string
    thumbnailImageStyle?: object

    buttonText?: string
    classNameButton?: string
    classNameError?: string
    classNameModalDialog?: string
    errorText?: string
    classNameLoading?: string
    loadingText?: string
    downloadFileName?: string
    isShowOriginalFile?: boolean
    isUseOnlyPreviewText?: boolean

    actions?: {
        onPreview?: () => void
        onClosePreview?: () => void
    }
}
