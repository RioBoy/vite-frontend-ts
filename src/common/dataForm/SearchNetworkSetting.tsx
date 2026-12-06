import { useState, useEffect, useId, FC } from 'react'
import { isEmpty } from 'lodash'
import { AsyncTypeahead } from 'react-bootstrap-typeahead'
import 'react-bootstrap-typeahead/css/Typeahead.css'
import { useHookContextForm } from '@/context/Form.context'
import { listNetworkSetting } from '@/service/api/network/network.api'
import { checkBooleanFormRequest } from '@/helper/condition.helper'
import { SearchNetworkSettingResponse } from '@/type/network.type'
import { isResDataEmpty, isSuccess } from '@/helper/base/condition.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    DefaultSearchComponentNetwork,
    SearchNetworkSettingProps,
} from './type/dataForm.type'

const SearchNetworkSetting: FC<SearchNetworkSettingProps> = (props) => {
    const ctx = useHookContextForm()
    const uniqueId = useId()

    const {
        id = '',
        label = '',
        className = '',
        classNameInput = '',
        nameOfChange = '',
        placeholder = 'Search by Network Setting Name',
        tokenCancel = 'list',
        keyName = 'id',

        icon = null,

        disabled = false,

        dataNetworkSetting = {},
        isUseDataNetworkSettingToHandle = false,

        isUseHook = false,
        required = false,
        isEdit = false,

        isOnlyChoose = false,
        networkSettingIds = [],

        actions = {
            onChange: () => {},
        },
    } = props

    const _handleChange = (
        passValue: string | unknown = '',
        dataDetail: SearchNetworkSettingResponse,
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

    const idInput = id || 'text-search-network-setting-' + props.name + uniqueId

    const [selectedData, setSelectedData] = useState<
        SearchNetworkSettingResponse[]
    >([])

    const [query, setQuery] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [options, setOptions] = useState<SearchNetworkSettingResponse[]>([])
    const [search, setSearch] = useState<DefaultSearchComponentNetwork>({
        term: '',
    })

    const latestSearch: DefaultSearchComponentNetwork = search

    const _handleFilterOptions = (passOptions = []) => {
        const newOptions = []

        passOptions.forEach((vm) => {
            const index = networkSettingIds.findIndex(
                (dataId) => dataId === vm[keyName],
            )
            const checkIndex = index > -1 ? false : true

            if (checkIndex) {
                newOptions.push(vm)
            }
        })

        return newOptions
    }

    const _handleSelected = (newData: SearchNetworkSettingResponse) => {
        setSelectedData([newData])
        _handleChange(newData?.[keyName] || '', newData)
    }

    const _handleFilter = (option) => {
        let found: number = 0
        const stringQuery: string = query.toLocaleLowerCase()

        const filteredBy: string[] = ['name']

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
            term: query,
        }))

        _handleGet({
            term: query,
        })
    }

    const _handlePagination = () => {
        setSearch((prev) => ({
            ...prev,
        }))
    }

    const _handleGet = (newDataSearch: DefaultSearchComponentNetwork) => {
        const dataSearch = !isEmpty(newDataSearch)
            ? { ...newDataSearch }
            : { ...latestSearch }
        setIsLoading(true)

        listNetworkSetting<DefaultSearchComponentNetwork>(
            dataSearch,
            props.name + tokenCancel,
        ).then((resData) => {
            setIsLoading(false)

            if (isSuccess(resData) && !isResDataEmpty(resData)) {
                const newOptions = resData.result || []

                if (!isEmpty(dataNetworkSetting)) {
                    const index: number = newOptions.findIndex(
                        (e) => e[keyName] === dataNetworkSetting[keyName],
                    )

                    if (index > -1) {
                        setSelectedData([newOptions[index]])

                        if (isUseDataNetworkSettingToHandle) {
                            _handleChange('', newOptions[index])
                        }
                    }
                }

                setOptions((prev) => [...newOptions])
            }
        })
    }

    useEffect(() => {
        if (!isEmpty(dataNetworkSetting)) {
            !isEmpty(dataNetworkSetting?.name) && isEdit
                ? _handleSearch(dataNetworkSetting?.name)
                : null
        } else {
            _handleSelected({})
        }
    }, [dataNetworkSetting?.name])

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
                labelKey={(option: SearchNetworkSettingResponse) =>
                    `${option.name}`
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
                onChange={(selected: SearchNetworkSettingResponse[]) => {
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
                    option: SearchNetworkSettingResponse,
                ) => {
                    return (
                        <div className="wp-data" key={option[keyName]}>
                            <h5 className="fs-18 fw-500 text-neutral-100 mb-0 mt-1">
                                {option.name || '-'}
                            </h5>

                            <p className="fs-14 fw-500 text-neutral-200 my-1">
                                {checkBooleanFormRequest(option.is_public_ip)
                                    ? 'Public'
                                    : 'Private'}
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

export default SearchNetworkSetting
