import { useState, useEffect, useId, FC } from 'react'
import { isEmpty } from 'lodash'
import { AsyncTypeahead, Token } from 'react-bootstrap-typeahead'
import 'react-bootstrap-typeahead/css/Typeahead.css'
import { useHookContextForm } from '@/context/Form.context'
import { SearchItemResponse } from '@/type/itemWarehouse.type'
import { getItemWarehouse } from '@/service/api/inventory/itemWarehouse.api'
import { isResDataEmpty, isSuccess } from '@/helper/base/condition.helper'
import { AvatarCardBox } from '@/component/general/Avatar'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    DefaultSearchItemWarehouseComponent,
    SearchItemWarehouseProps,
} from './type/dataForm.type'

const SearchItemWarehouse: FC<SearchItemWarehouseProps> = (props) => {
    const ctx = useHookContextForm()
    const uniqueId = useId()

    const {
        id = '',
        label = '',
        className = '',
        classNameInput = '',
        nameOfChange = '',
        placeholder = 'Type Search Item (e.g Kabel)',
        tokenCancel = 'list',
        keyName = 'id',

        companyOfficeId = 1,

        icon = null,

        disabled = false,

        dataItem = {},
        isUseDataItemToHandle = false,

        isUseHook = false,
        required = false,
        isEdit = false,

        isAllStatus = false,
        isDisabledUseForSaleAndQtyEmpty = true,

        isOnlyChoose = false,
        itemIds = [],

        actions = {
            onChange: () => {},
        },
    } = props

    const _handleChange = (
        passValue: string | unknown = '',
        dataDetail: SearchItemResponse,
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

    const idInput = id || 'text-search-item-warehouse-' + props.name + uniqueId

    const [selectedData, setSelectedData] = useState<SearchItemResponse[]>([])

    const [query, setQuery] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [options, setOptions] = useState<SearchItemResponse[]>([])
    const [search, setSearch] = useState<DefaultSearchItemWarehouseComponent>({
        page: 1,
        companyOfficeId: 1,
        search: '',
    })

    const latestSearch: DefaultSearchItemWarehouseComponent = search

    const _handleFilterOptions = (passOptions = []) => {
        const newOptions = []

        passOptions.forEach((vm) => {
            const index = itemIds.findIndex((dataId) => dataId === vm[keyName])
            const checkIndex = index > -1 ? false : true

            if (checkIndex) {
                newOptions.push(vm)
            }
        })

        return newOptions
    }

    const _handleSelected = (newData: SearchItemResponse) => {
        !isOnlyChoose ? setSelectedData([newData]) : null
        _handleChange(newData?.id || '', newData)
    }

    const _handleFilter = (option) => {
        let found = 0
        const stringQuery = query.toLocaleLowerCase()

        const filteredBy = ['name', 'surname', 'givenName']

        filteredBy.forEach((key) => {
            const search = option[key]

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

    const _handleGet = (newDataSearch: DefaultSearchItemWarehouseComponent) => {
        const dataSearch = !isEmpty(newDataSearch)
            ? { ...newDataSearch, companyOfficeId }
            : { ...latestSearch }
        setIsLoading(true)

        getItemWarehouse<DefaultSearchItemWarehouseComponent>(
            {
                ...dataSearch,
                ...(isAllStatus ? { allStatus: true } : {}),
            },
            props.name + tokenCancel,
        ).then((resData) => {
            setIsLoading(false)

            if (isSuccess(resData) && !isResDataEmpty(resData)) {
                const newOptions =
                    resData.result.map((vm: SearchItemResponse) => {
                        const qtyAvailable = Number(vm.quantity?.available)
                        const forSale = vm.forSale
                        return {
                            ...vm,
                            disabled: isAllStatus
                                ? false
                                : isDisabledUseForSaleAndQtyEmpty
                                ? qtyAvailable && forSale
                                    ? false
                                    : true
                                : false,
                        }
                    }) || []

                if (!isEmpty(dataItem)) {
                    const index = newOptions.findIndex(
                        (e) =>
                            e[keyName] === dataItem[keyName] ||
                            e.name === dataItem.name,
                    )

                    if (index > -1) {
                        setSelectedData([newOptions[index]])

                        if (isUseDataItemToHandle) {
                            _handleChange('', newOptions[index])
                        }
                    }
                }

                if (dataSearch.page > 1) {
                    setOptions((oldOptions) => [...oldOptions, ...newOptions])
                } else {
                    setOptions((prev) => [...newOptions])
                }
            } else if (resData.isCanceled) {
                setIsLoading(true)
            }
        })
    }

    useEffect(() => {
        if (!isEmpty(dataItem)) {
            !isEmpty(dataItem?.name) && isEdit
                ? _handleSearch(dataItem?.name)
                : null
        } else {
            _handleSelected({})
        }
    }, [dataItem?.name])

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
                labelKey={(option: SearchItemResponse) => `${option.name}`}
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
                onChange={(selected: SearchItemResponse[]) => {
                    isOnlyChoose && !isEmpty(selected[0])
                        ? _handleSelected(selected[0])
                        : !isOnlyChoose
                        ? _handleSelected(selected[0])
                        : null
                }}
                filterBy={(option, props) => {
                    return _handleFilter(option)
                }}
                renderMenuItemChildren={(option: SearchItemResponse) => {
                    return (
                        <div className="wp-data" key={option[keyName]}>
                            <AvatarCardBox
                                src={option.photo}
                                content={
                                    <>
                                        <h5 className="fs-16 fw-500 mb-0">
                                            {option.name}
                                        </h5>

                                        <p className="text-neutral-100 my-1">
                                            {option.brand?.name || '-'}
                                        </p>

                                        <div className="d-flex align-items-centerP justify-content-between">
                                            <div className="pe-2">
                                                <p className="text-neutral-200 mb-1">
                                                    Stock Available :{' '}
                                                    {option?.quantity
                                                        ?.available || '-'}
                                                </p>
                                                <p className="fs-12 text-blue-300 mb-2 mb-md-0">
                                                    {option.sellingPriceFormat}
                                                    {option?.unit?.name
                                                        ? ' / ' +
                                                          option.unit.name
                                                        : ''}
                                                </p>
                                            </div>

                                            <div className="text-end">
                                                <p className="fs-13 text-neutral-200 mb-1">
                                                    {option.warehouse.name}
                                                </p>

                                                <div
                                                    className={joinClassNameHelper(
                                                        'badge fs-12',
                                                        option.forSale
                                                            ? 'bg-success-200'
                                                            : 'bg-warning-200',
                                                    )}>
                                                    {option.forSale
                                                        ? 'For Sale'
                                                        : 'Not For Sale'}
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                }
                            />
                        </div>
                    )
                }}
                renderToken={(option: SearchItemResponse, props, idx) => (
                    <Token option={option} disabled={option.disabled}>
                        {option.label}
                    </Token>
                )}
                clearButton
                disabled={disabled || isLoading}
            />
        </div>
    )
}

export default SearchItemWarehouse
