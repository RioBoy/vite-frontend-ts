import { FC, useEffect, useId, useRef, useState } from 'react'
import { isEmpty, isFunction } from 'lodash'
import { AsyncTypeahead, Hint } from 'react-bootstrap-typeahead'
import 'react-bootstrap-typeahead/css/Typeahead.css'
import { useHookContextForm } from '@/context/Form.context'
import { Loading, NotAvailable } from '@/component/general/TextDefault'
import { getServiceLocation } from '@/service/api/customer/serviceLocation.api'
import { isResDataEmpty, isSuccess } from '@/helper/base/condition.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { searchServiceLocPlaceholder } from '@/config/serviceLoc.config'
import { SearchServiceLocationResponse } from '@/type/serviceLoc.type'
import {
    DefaultSearchComponent,
    DefaultSearchServiceLocation,
    SearchServiceLocationProps,
} from './type/dataForm.type'

// Tampilan default item dropdown; project bisa menggantinya lewat prop renderOption
const DefaultOptionServiceLocation: FC<{
    option: SearchServiceLocationResponse
}> = ({ option }) => (
    <>
        <h5 className="fs-18 fw-500 text-neutral-100 mb-0 mt-1">
            {option.locationId || '-'}
        </h5>

        <p className="fs-14 fw-500 text-neutral-200 my-1">
            {option.customer?.fullName || '-'}
        </p>

        <p className="fs-14 text-neutral-200 mb-0">{option.circuitId || '-'}</p>
    </>
)

const SearchServiceLocation: FC<SearchServiceLocationProps> = (props) => {
    const isComponentFirstRenderRef = useRef(true)
    const inputRefTypeHead = useRef(null)
    const ctx = useHookContextForm()
    const uniqueId = useId()

    const {
        id = '',
        label = '',
        className = '',
        classNameInput = '',
        nameOfChange = '',
        placeholder = searchServiceLocPlaceholder,
        tokenCancel = 'list',
        keyName = 'uuid',

        classNameSearch = '',
        isUseDefaultMarginSearch = true,

        classNameLoading = '',
        isUseDefaultMarginLoading = true,

        classNameNotAvailable = '',
        isUseDefaultMarginNotAvailable = true,

        icon = null,

        disabled = false,
        isAutoFocus = false,
        isClearWhenBlur = false,

        dataServiceLocation = {},
        isUseDataServiceLocToHandle = false,

        isUseTerminate = false,

        isUseCopyPasteEvent = true,

        isUseHook = false,
        required = false,
        isEdit = false,

        renderOption = null,

        actions = {
            onChange: () => {},
            onSetSelected: () => {},
        },
    } = props

    const _handleChange = (
        passValue: string | unknown = '',
        dataDetail: SearchServiceLocationResponse,
    ) => {
        if (!isEmpty(ctx.__value) && isUseHook) {
            if (nameOfChange) {
                ctx.__actions[nameOfChange](props.name, passValue, dataDetail)
            } else {
                ctx.__handleChange(props.name, passValue)
            }
        } else {
            actions.onChange(props.name, passValue, dataDetail)
        }
    }

    // ****
    // =========  Setup For Searching ========

    const idInput =
        id || 'text-search-service-location-' + props.name + uniqueId

    const [selectedData, setSelectedData] = useState<
        SearchServiceLocationResponse[]
    >([])

    const [query, setQuery] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [options, setOptions] = useState<SearchServiceLocationResponse[]>([])
    const [search, setSearch] = useState<DefaultSearchComponent>({
        page: 1,
        search: '',
    })

    // handle copy/paste
    const [isPasteEvent, setIsPasteEvent] = useState<boolean>(false)

    const latestSearch: DefaultSearchComponent = search

    const _handleSelected = (newData: SearchServiceLocationResponse) => {
        if (isComponentFirstRenderRef.current) {
            isComponentFirstRenderRef.current = false
            return
        }

        setSelectedData([newData])
        _handleChange(newData?.[keyName] || '', newData)
    }

    const _handleFilter = (option: SearchServiceLocationResponse) => {
        let found: number = 0
        const stringQuery: string = query.toLocaleLowerCase()

        const filteredBy: string[] = [
            'locationId',
            'locationNickName',
            'fullName',
        ]

        filteredBy.forEach((key) => {
            let search: string

            if (!isEmpty(option.customer) && key === 'fullName') {
                search = option.customer[key]
            } else {
                search = option[key]
            }

            if (search) {
                if (search.toLowerCase().includes(stringQuery)) {
                    found++
                }
            }
        })

        return !!found
    }

    const _handleSearch = (query: string = '') => {
        setSearch({
            page: 1,
            search: query.trimStart(),
        })

        _handleGet({
            page: 1,
            search: query.trimStart(),
        })
    }

    const _handlePagination = () => {
        setSearch((prev) => ({
            ...prev,
            page: prev.page + 1,
        }))
    }

    const _handleGet = (newDataSearch: DefaultSearchComponent) => {
        const dataSearch = !isEmpty(newDataSearch)
            ? { ...newDataSearch }
            : { ...latestSearch }
        setIsLoading(true)

        getServiceLocation<DefaultSearchServiceLocation>(
            {
                ...dataSearch,
                all: true,
                ...(isUseTerminate ? { terminate: true } : {}),
            },
            props.name + tokenCancel,
        )
            .then((resData) => {
                setIsLoading(false)

                if (isSuccess(resData) && !isResDataEmpty(resData)) {
                    const newOptions: SearchServiceLocationResponse[] =
                        resData.result || []

                    if (isPasteEvent && isUseCopyPasteEvent) {
                        setSelectedData([newOptions[0]])
                        setIsPasteEvent(false)
                    }

                    if (!isEmpty(dataServiceLocation)) {
                        const index = newOptions.findIndex(
                            (vm) =>
                                vm[keyName] === dataServiceLocation[keyName] ||
                                vm.locationId ===
                                    dataServiceLocation.locationId,
                        )

                        if (index > -1) {
                            setSelectedData([newOptions[index]])

                            if (isUseDataServiceLocToHandle) {
                                _handleChange('', newOptions[index])
                            }

                            if (isFunction(actions.onSetSelected)) {
                                actions.onSetSelected(newOptions[index])
                            }
                        }
                    }

                    if (dataSearch.page > 1) {
                        setOptions((oldOptions) => [
                            ...oldOptions,
                            ...newOptions,
                        ])
                    } else {
                        setOptions(newOptions)
                    }
                } else if (resData.isCanceled) {
                    setIsLoading(true)
                }
            })
            .catch(() => {
                setIsLoading(false)
            })
    }

    // Handle auto focus
    useEffect(() => {
        if (inputRefTypeHead.current && isAutoFocus) {
            inputRefTypeHead.current.focus()
        } else if (
            inputRefTypeHead.current &&
            !isAutoFocus &&
            isClearWhenBlur
        ) {
            inputRefTypeHead.current.clear()
        }
    }, [isAutoFocus])

    useEffect(() => {
        if (!isEmpty(dataServiceLocation)) {
            !isEmpty(dataServiceLocation?.locationId) && isEdit
                ? _handleSearch(dataServiceLocation?.locationId)
                : null
        } else {
            _handleSelected({})
        }
    }, [dataServiceLocation?.locationId])

    const _renderInput = ({ inputRef, referenceElementRef, ...inputProps }) => {
        return (
            <Hint className={!isEmpty(icon) ? 'fm-input-search' : ''}>
                <input
                    {...inputProps}
                    ref={(input) => {
                        inputRef(input)
                        if (isFunction(referenceElementRef)) {
                            referenceElementRef(input)
                        }
                    }}
                    className={joinClassNameHelper(
                        'form-control',
                        classNameInput,
                    )}
                />

                {!isEmpty(icon) ? (
                    <span className="fm-place-icon">{icon}</span>
                ) : null}
            </Hint>
        )
    }

    return (
        <div className={joinClassNameHelper('form-group', className)}>
            {label ? (
                <label htmlFor={idInput} className="form-label">
                    {label}
                    <span className="text-danger-200 fs-16">
                        {required ? '*' : ''}
                    </span>
                </label>
            ) : null}

            <AsyncTypeahead
                ref={inputRefTypeHead}
                id={idInput}
                className="custom-dropdown-employee"
                isLoading={isLoading}
                minLength={3}
                labelKey={(option: SearchServiceLocationResponse) =>
                    `${option.locationId}`
                }
                onSearch={(query) => {
                    if (!isPasteEvent) {
                        _handleSearch(query)
                    }
                }}
                onPaginate={_handlePagination}
                paginate
                options={options}
                placeholder={placeholder}
                paginationText="More results..."
                caseSensitive={false}
                useCache={false}
                selected={
                    !isLoading
                        ? !isEmpty(selectedData[0])
                            ? [selectedData[0]]
                            : []
                        : []
                }
                onChange={(selected: SearchServiceLocationResponse[]) => {
                    _handleSelected(selected[0])
                }}
                onKeyDown={(event) => {
                    if (
                        (event.ctrlKey || event.metaKey) &&
                        event.key === 'v' &&
                        isUseCopyPasteEvent
                    ) {
                        setIsPasteEvent(true)
                    }
                }}
                inputProps={{
                    onPaste: (e) => {
                        if (isPasteEvent && isUseCopyPasteEvent) {
                            _handleSearch(e.clipboardData.getData('text'))
                        }
                    },
                }}
                filterBy={(option: SearchServiceLocationResponse) =>
                    _handleFilter(option)
                }
                promptText={
                    <NotAvailable
                        text="Type to search..."
                        isUseDefaultMargin={isUseDefaultMarginSearch}
                        classNameContent={classNameSearch}
                    />
                }
                searchText={
                    <Loading
                        isUseDefaultMargin={isUseDefaultMarginLoading}
                        classNameContent={classNameLoading}
                    />
                }
                emptyLabel={
                    <NotAvailable
                        isUseDefaultMargin={isUseDefaultMarginNotAvailable}
                        classNameContent={classNameNotAvailable}
                    />
                }
                renderInput={_renderInput}
                renderMenuItemChildren={(
                    option: SearchServiceLocationResponse,
                ) => (
                    <div className="wp-data" key={option[keyName]}>
                        {isFunction(renderOption) ? (
                            renderOption(option)
                        ) : (
                            <DefaultOptionServiceLocation option={option} />
                        )}
                    </div>
                )}
                clearButton
                disabled={disabled}
            />
        </div>
    )
}

export default SearchServiceLocation
