import { useState, useEffect, useId, FC } from 'react'
import { isEmpty } from 'lodash'
import { AsyncTypeahead } from 'react-bootstrap-typeahead'
import 'react-bootstrap-typeahead/css/Typeahead.css'
import { useHookContextForm } from '@/context/Form.context'
import { isResDataEmpty, isSuccess } from '@/helper/base/condition.helper'
import { listProduct } from '@/service/api/business/product.api'
import { SearchProductResponse } from '@/type/product.type'
import { GROUP_INTERNET_ID } from '@/config/product.config'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    DefaultSearchComponent,
    DefaultSearchProduct,
    SearchProductProps,
} from './type/dataForm.type'

const SearchProduct: FC<SearchProductProps> = (props) => {
    const ctx = useHookContextForm()
    const uniqueId = useId()

    const {
        id = '',
        label = '',
        className = '',
        classNameInput = '',
        nameOfChange = '',
        placeholder = 'Search by Product Name or Number',
        tokenCancel = 'list',
        keyName = 'id',
        keySelected = 'name',

        icon = null,

        disabled = false,

        dataProduct = {},
        isUseDataProductToHandle = false,

        isActive = true,
        isOnlyGroupInternet = false,

        isUseHook = false,
        required = false,
        isEdit = false,

        isOnlyChoose = false,
        productIds = [],

        actions = {
            onChange: () => {},
        },
    } = props

    const _handleChange = (
        passValue: string | unknown = '',
        dataDetail: SearchProductResponse,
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

    const idInput = id || 'text-search-product-' + props.name + uniqueId

    const [selectedData, setSelectedData] = useState<SearchProductResponse[]>(
        [],
    )

    const [query, setQuery] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [options, setOptions] = useState<SearchProductResponse[]>([])
    const [search, setSearch] = useState<DefaultSearchComponent>({
        page: 1,
        search: '',
    })

    const latestSearch: DefaultSearchComponent = search

    const _handleFilterOptions = (passOptions = []) => {
        const newOptions = []

        passOptions.forEach((vm) => {
            const index = productIds.findIndex(
                (dataId) => dataId === vm[keyName],
            )
            const checkIndex = index > -1 ? false : true

            if (checkIndex) {
                newOptions.push(vm)
            }
        })

        return newOptions
    }

    const _handleSelected = (newData: SearchProductResponse) => {
        setSelectedData([newData])
        _handleChange(newData?.[keyName] || '', newData)
    }

    const _handleFilter = (option) => {
        let found: number = 0
        const stringQuery: string = query.toLocaleLowerCase()

        const filteredBy: string[] = ['name', 'number']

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
        setSearch((prev) => ({
            page: 1,
            search: query,
        }))

        _handleGet({
            page: 1,
            search: query,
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

        listProduct<DefaultSearchProduct>(
            {
                ...dataSearch,
                hasPagination: false,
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
                        (e) => e.group?.id === GROUP_INTERNET_ID,
                    )

                    newOptions = onlyGroupInternetOpt
                }

                if (!isEmpty(dataProduct)) {
                    const index: number = newOptions.findIndex(
                        (e) => e[keyName] === dataProduct[keyName],
                    )

                    if (index > -1) {
                        setSelectedData([newOptions[index]])

                        if (isUseDataProductToHandle) {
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
        if (!isEmpty(dataProduct)) {
            !isEmpty(dataProduct?.[keySelected]) && isEdit
                ? _handleSearch(dataProduct?.[keySelected])
                : null
        } else {
            _handleSelected({})
        }
    }, [dataProduct?.[keySelected]])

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
                labelKey={(option: SearchProductResponse) => `${option.name}`}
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
                onChange={(selected: SearchProductResponse[]) => {
                    isOnlyChoose && !isEmpty(selected[0])
                        ? _handleSelected(selected[0])
                        : !isOnlyChoose
                        ? _handleSelected(selected[0])
                        : null
                }}
                filterBy={(option, props) => {
                    return _handleFilter(option)
                }}
                renderMenuItemChildren={(option: SearchProductResponse) => {
                    return (
                        <div className="wp-data" key={option[keyName]}>
                            <h5 className="fs-18 fw-500 text-neutral-100 mb-0 mt-1">
                                {option.name || '-'}
                            </h5>

                            <p className="fs-14 fw-500 text-neutral-200 my-1">
                                #{option.number || '-'}
                            </p>

                            <p className="fs-12 fw-500 text-neutral-200 my-1">
                                {option.category?.name || '-'}
                            </p>

                            <p className="fs-14 text-neutral-200 mb-0">
                                {option.monthlyFee || '-'}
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

export default SearchProduct
