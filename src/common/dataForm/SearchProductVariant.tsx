import { useState, useEffect, useId, FC } from 'react'
import { isEmpty } from 'lodash'
import { AsyncTypeahead } from 'react-bootstrap-typeahead'
import 'react-bootstrap-typeahead/css/Typeahead.css'
import { useHookContextForm } from '@/context/Form.context'
import { isResDataEmpty, isSuccess } from '@/helper/base/condition.helper'
import { listProductVariant } from '@/service/api/business/productVariant.api'
import { SearchProductVariantResponse } from '@/type/product.type'
import { GROUP_INTERNET_ID } from '@/config/product.config'
import currencyHelper from '@/helper/currency.helper'
import { calculateMarkupFee } from '@/helper/product.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    DefaultSearchComponent,
    DefaultSearchProductVariant,
    SearchProductVariantProps,
} from './type/dataForm.type'

const SearchProductVariant: FC<SearchProductVariantProps> = (props) => {
    const ctx = useHookContextForm()
    const uniqueId = useId()

    const {
        id = '',
        label = '',
        className = '',
        classNameInput = '',
        nameOfChange = '',
        placeholder = 'Search by Product Variant Name or Number',
        tokenCancel = 'list',
        keyName = 'id',
        keySelected = 'name',

        icon = null,

        disabled = false,

        dataProductVariant = {},
        isUseDataProductVariantToHandle = false,

        isActive = true,
        isOnlyGroupInternet = false,
        isUsePreviousSelected = false,
        isIncludeMarkup = false,

        isUseHook = false,
        required = false,
        isEdit = false,

        isOnlyChoose = false,
        productVariantIds = [],

        actions = {
            onChange: () => {},
        },
    } = props

    const _handleChange = (
        passValue: string | unknown = '',
        dataDetail: SearchProductVariantResponse,
    ) => {
        if (isOnlyChoose && nameOfChange) {
            _handleOnlyChoose(dataDetail)
        } else {
            if (!isEmpty(ctx.__value) && isUseHook) {
                if (nameOfChange) {
                    ctx.__actions[nameOfChange](
                        props.name,
                        passValue,
                        dataDetail,
                    )
                } else {
                    ctx.__handleChange(props.name, passValue)
                }
            } else {
                actions.onChange(props.name, passValue, dataDetail)
            }
        }
    }

    const _handleOnlyChoose = (dataDetail: object = {}) => {
        const isCheckValue: boolean = !isEmpty(ctx.__value)

        if (isCheckValue && isUseHook) {
            ctx.__actions[nameOfChange](dataDetail)
        } else {
            props.actions[nameOfChange](dataDetail)
        }
    }

    // ****
    // =========  Setup For Searching ========

    const idInput = id || 'text-search-product-variant-' + props.name + uniqueId

    const [selectedData, setSelectedData] = useState<
        SearchProductVariantResponse[]
    >([])

    const [query, setQuery] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [options, setOptions] = useState<SearchProductVariantResponse[]>([])
    const [search, setSearch] = useState<DefaultSearchComponent>({
        page: 1,
        search: '',
    })

    const latestSearch: DefaultSearchComponent = search

    const _handleFilterOptions = (passOptions = []) => {
        const newOptions = []

        passOptions.forEach((vm) => {
            const index = productVariantIds.findIndex(
                (dataId) => dataId === vm[keyName],
            )
            const checkIndex = index > -1 ? false : true

            if (checkIndex) {
                newOptions.push(vm)
            }
        })

        return newOptions
    }

    const _handleSelected = (newData: SearchProductVariantResponse) => {
        setSelectedData([newData])
        _handleChange(newData?.[keyName] || '', newData)
    }

    const _handleFilter = (option) => {
        let found: number = 0
        const stringQuery: string = query.toLocaleLowerCase()

        const filteredBy: string[] = ['alias', 'number']

        filteredBy.forEach((key) => {
            const search: string = option[key]

            if (search) {
                if (search.toLowerCase().includes(stringQuery)) {
                    found++
                }
            }
        })

        return !!found
    }

    const _handleSearch = (query: string = '') => {
        const encodedQuery = encodeURIComponent(query)

        setSearch((prev) => ({
            page: 1,
            search: query,
        }))

        _handleGet({
            page: 1,
            search: encodedQuery,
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

        listProductVariant<DefaultSearchProductVariant>(
            {
                ...dataSearch,
                all: true,
                active: isActive,
            },
            props.name + tokenCancel,
        ).then((resData) => {
            setIsLoading(false)
            if (isSuccess(resData) && !isResDataEmpty(resData)) {
                let newOptions = resData.result || []

                if (isOnlyGroupInternet) {
                    const onlyGroupInternetOpt = newOptions.filter(
                        (e) => e.product?.group?.id === GROUP_INTERNET_ID,
                    )

                    newOptions = onlyGroupInternetOpt
                }

                if (!isEmpty(dataProductVariant)) {
                    const index: number = newOptions.findIndex(
                        (e) => e[keyName] === dataProductVariant[keyName],
                    )

                    if (index > -1) {
                        setSelectedData([newOptions[index]])

                        if (isUseDataProductVariantToHandle) {
                            _handleChange('', newOptions[index])
                        }
                    }
                }

                if (dataSearch.page > 1) {
                    setOptions((oldOptions) => [...oldOptions, ...newOptions])
                } else {
                    setOptions((prev) => [...newOptions])
                }
            }
        })
    }

    useEffect(() => {
        if (!isEmpty(dataProductVariant)) {
            !isEmpty(dataProductVariant?.[keySelected]) && isEdit
                ? _handleSearch(dataProductVariant?.[keySelected])
                : isUsePreviousSelected
                ? _handleSelected(dataProductVariant)
                : null
        } else {
            _handleSelected({})
        }
    }, [dataProductVariant?.[keySelected]])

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
                id={idInput}
                className="custom-dropdown-employee"
                isLoading={isLoading}
                minLength={3}
                labelKey={(option: SearchProductVariantResponse) =>
                    `${option.alias}`
                }
                onSearch={_handleSearch}
                onPaginate={_handlePagination}
                paginate
                options={isOnlyChoose ? _handleFilterOptions(options) : options}
                placeholder={placeholder}
                paginationText="More results..."
                caseSensitive={false}
                delay={350}
                useCache={false}
                selected={
                    !isLoading && !isOnlyChoose
                        ? !isEmpty(selectedData[0])
                            ? [selectedData[0]]
                            : []
                        : []
                }
                onChange={(selected: SearchProductVariantResponse[]) => {
                    isOnlyChoose && !isEmpty(selected[0])
                        ? _handleSelected(selected[0])
                        : !isOnlyChoose
                        ? _handleSelected(selected[0])
                        : null
                }}
                filterBy={(option, props) => {
                    return _handleFilter(option)
                }}
                renderMenuItemChildren={(
                    option: SearchProductVariantResponse,
                ) => {
                    // prettier-ignore
                    const recurringFee = !isIncludeMarkup
                        ? option.recurringFee || 0
                        : (option.recurringFee || 0) + (calculateMarkupFee(option.recurringFee, option.markup) || 0)

                    return (
                        <div className="wp-data" key={option[keyName]}>
                            <h5 className="fs-18 fw-500 text-neutral-100 mb-0 mt-1">
                                {option.alias || '-'}
                            </h5>

                            <p className="fs-14 fw-500 text-neutral-200 my-1">
                                #{option.number || '-'}
                            </p>

                            <p className="fs-12 fw-500 text-neutral-200 my-1">
                                {option.product?.category?.name || '-'}
                            </p>

                            <p className="fs-14 text-neutral-200 mb-0">
                                {currencyHelper(recurringFee || 0)}
                            </p>
                        </div>
                    )
                }}
                clearButton
                disabled={disabled || isLoading}
            />
        </div>
    )
}

export default SearchProductVariant
