import { useState, useEffect, useId, FC } from 'react'
import { isArray, isEmpty } from 'lodash'
import SelectOption from '@/component/form/SelectOption'
import useComponentInputConfigHook from '@/hook/base/useComponentInputConfig.hook'
import { useHookContextForm } from '@/context/Form.context'
import useBranchOfficeStore from '@/store/useBranchOffice.store'
import {
    SelectedBranchOfficeOption,
    SelectOptionBranchOfficeProps,
} from './type/dataForm.type'

const SelectOptionBranchOffice: FC<SelectOptionBranchOfficeProps> = (props) => {
    const uniqueId = useId()
    const ctx = useHookContextForm()

    const { __list } = useBranchOfficeStore({
        isFormatList: false,
    })

    const _configList = (): SelectedBranchOfficeOption[] => {
        return __list.map((vm) => ({
            value: vm.id,
            label: vm.name,
        }))
    }

    const {
        id = 'select-branch-office' + uniqueId,
        name = '',
        className = '',
        label = '',
        placeholder = 'Select Branch Office',

        nameOfChange = '',
        valueKey = 'value',

        isUseHook = false,

        required = false,
        disabled = false,
        isMulti = false,

        isOnlyChoose = false,
        branchIds = [],

        actions = {
            onChange: () => {},
        },

        others = {},
    } = props

    const myId = id || 'select-option-branch-office' + name + uniqueId

    const { dataValue } = useComponentInputConfigHook(
        ctx,
        props?.actions?.onChange || null,
        props.name,
        props.value,
    )

    const [selectedData, setSelectedData] = useState<
        SelectedBranchOfficeOption[]
    >([])
    const [options, setOptions] = useState<SelectedBranchOfficeOption[]>([])

    const _handleSelectData = (
        data: SelectedBranchOfficeOption | null = null,
    ) => {
        if (isOnlyChoose && nameOfChange) {
            _handleOnlyChoose(data)
        } else {
            if (!isEmpty(ctx.__value) && isUseHook) {
                if (nameOfChange) {
                    ctx.__actions[nameOfChange](
                        props.name,
                        data?.[valueKey],
                        data,
                    )
                } else {
                    ctx.__handleChange(props.name, data?.[valueKey] || '')
                }
            } else {
                if (isMulti) {
                    actions.onChange(props.name, data?.[valueKey], data)
                } else {
                    actions.onChange(props.name, data?.[valueKey] || '', data)
                }
            }
        }
    }

    const _handleOnlyChoose = (
        dataDetail: SelectedBranchOfficeOption | null = null,
    ) => {
        const isCheckValue = !isEmpty(ctx.__value)

        if (isCheckValue && isUseHook) {
            ctx.__actions[nameOfChange](dataDetail)
        } else {
            props.actions[nameOfChange](dataDetail)
        }
    }

    useEffect(() => {
        if (!isOnlyChoose) {
            const findData = _configList().filter((vm) => {
                if (!isMulti && !isArray(dataValue)) {
                    return vm?.[valueKey] === dataValue
                } else {
                    return dataValue.includes(vm?.[valueKey])
                }
            })
            setSelectedData(!isEmpty(findData) ? findData : [])
        }
    }, [isOnlyChoose, dataValue])

    // handle only choose
    useEffect(() => {
        if (isOnlyChoose) {
            const filterOptions = _configList().filter(
                (vm) => !branchIds.includes(vm?.[valueKey]),
            )

            setOptions(filterOptions)
        }
    }, [isOnlyChoose, branchIds, __list])

    return (
        <SelectOption
            className={className}
            label={label}
            id={myId}
            {...(!isOnlyChoose ? { value: selectedData } : {})}
            onChange={(data) => _handleSelectData(data)}
            options={isOnlyChoose ? options : _configList()}
            placeholder={placeholder}
            isClearable
            isMulti={isMulti}
            required={required}
            disabled={disabled}
            others={others}
        />
    )
}

export default SelectOptionBranchOffice
