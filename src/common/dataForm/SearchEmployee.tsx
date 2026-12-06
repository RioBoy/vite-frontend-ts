import { useState, useEffect, useId, FC } from 'react'
import { isEmpty } from 'lodash'
import { AsyncTypeahead } from 'react-bootstrap-typeahead'
import 'react-bootstrap-typeahead/css/Typeahead.css'
import { useHookContextForm } from '@/context/Form.context'
import { SearchEmployeeResponse } from '@/type/employee.type'
import { getEmployee } from '@/service/api/humanResource/employee.api'
import { isResDataEmpty, isSuccess } from '@/helper/base/condition.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    DefaultSearchComponent,
    SearchEmployeeProps,
} from './type/dataForm.type'

const SearchEmployee: FC<SearchEmployeeProps> = (props) => {
    const ctx = useHookContextForm()
    const uniqueId = useId()

    const {
        id = '',
        label = '',
        className = '',
        classNameInput = '',
        nameOfChange = '',
        placeholder = 'Search by Surname / Given Name',
        tokenCancel = 'list',
        keyName = 'id',

        icon = null,

        disabled = false,

        dataEmployee = {},
        isUseDataEmployeeToHandle = false,

        isUseHook = false,
        required = false,
        isEdit = false,

        isOnlyChoose = false,
        employeeIds = [],

        actions = {
            onChange: () => {},
        },
    } = props

    const _handleChange = (
        passValue: string | unknown = '',
        dataDetail: SearchEmployeeResponse,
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

    const idInput = id || 'text-search-employee-' + props.name + uniqueId

    const [selectedData, setSelectedData] = useState<SearchEmployeeResponse[]>(
        [],
    )

    const [query, setQuery] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [options, setOptions] = useState<SearchEmployeeResponse[]>([])
    const [search, setSearch] = useState<DefaultSearchComponent>({
        page: 1,
        search: '',
    })

    const latestSearch: DefaultSearchComponent = search

    const _handleFilterOptions = (passOptions = []) => {
        const newOptions = []

        passOptions.forEach((vm) => {
            const index = employeeIds.findIndex(
                (dataId) => dataId === vm[keyName],
            )
            const checkIndex = index > -1 ? false : true

            if (checkIndex) {
                newOptions.push(vm)
            }
        })

        return newOptions
    }

    const _handleSelected = (newData: SearchEmployeeResponse) => {
        !isOnlyChoose ? setSelectedData([newData]) : null
        _handleChange(newData?.[keyName] || '', newData)
    }

    const _handleFilter = (option) => {
        let found: number = 0
        const stringQuery: string = query.toLocaleLowerCase()

        const filteredBy: string[] = ['fullName', 'surname', 'givenName']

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

        getEmployee<DefaultSearchComponent>(
            dataSearch,
            props.name + tokenCancel,
        ).then((resData) => {
            setIsLoading(false)

            if (isSuccess(resData) && !isResDataEmpty(resData)) {
                const newOptions = resData.result || []

                if (!isEmpty(dataEmployee)) {
                    const index = newOptions.findIndex(
                        (e) =>
                            e[keyName] === dataEmployee[keyName] ||
                            e.fullName === dataEmployee.fullName,
                    )

                    if (index > -1) {
                        setSelectedData([newOptions[index]])

                        if (isUseDataEmployeeToHandle) {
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
        if (!isEmpty(dataEmployee)) {
            !isEmpty(dataEmployee?.fullName) && isEdit
                ? _handleSearch(dataEmployee?.fullName)
                : null
        } else {
            _handleSelected({})
        }
    }, [dataEmployee?.fullName])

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
                labelKey={(option: SearchEmployeeResponse) =>
                    `${option.fullName}`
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
                onChange={(selected: SearchEmployeeResponse[]) => {
                    isOnlyChoose && !isEmpty(selected[0])
                        ? _handleSelected(selected[0])
                        : !isOnlyChoose
                        ? _handleSelected(selected[0])
                        : null
                }}
                filterBy={(option, props) => {
                    return _handleFilter(option)
                }}
                renderMenuItemChildren={(option: SearchEmployeeResponse) => {
                    return (
                        <div className="wp-data" key={option[keyName]}>
                            <h5 className="fs-18 fw-500 text-neutral-100 mb-0 mt-1">
                                {option.fullName}
                            </h5>

                            <p className="fs-14 fw-500 text-neutral-200 my-1">
                                {option?.employment?.division?.name || '-'}
                            </p>

                            <p className="fs-12 fw-500 text-neutral-200 my-1">
                                {option.companyOffice?.name || '-'}
                            </p>

                            <p className="fs-14 text-neutral-200 mb-0">
                                {option.employeeNo || '-'}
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

export default SearchEmployee
