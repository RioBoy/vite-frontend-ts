import { useId, FC } from 'react'
import { isEmpty } from 'lodash'
import SelectTreeOption from '@/component/form/SelectTreeOption'
import useComponentInputConfigHook from '@/hook/base/useComponentInputConfig.hook'
import { useHookContextForm } from '@/context/Form.context'
import useBranchOfficeStore from '@/store/useBranchOffice.store'
import {
    SelectedBranchOffice,
    SelectTreeOptionBranchOfficeProps,
} from './type/dataForm.type'

const SelectTreeOptionBranchOffice: FC<SelectTreeOptionBranchOfficeProps> = (
    props,
) => {
    const uniqueId = useId()
    const ctx = useHookContextForm()

    const { __list } = useBranchOfficeStore({ isFormatList: false })

    const _configList = (passList: SelectedBranchOffice[] = []) => {
        return passList.map((vm) => ({
            value: vm.id,
            label: vm.name,
        }))
    }

    const {
        id = 'select-tree-branch-office' + uniqueId,
        name = '',
        className = '',
        label = '',
        nameOfChange = '',
        placeholder = 'Select Branch',

        isUseHook = false,

        required = false,
        disabled = false,

        actions = {
            onChange: () => {},
        },
        treeCheckable = true,
    } = props

    const myId = id || 'select-tree-option-branch-office' + name + uniqueId

    const { dataValue } = useComponentInputConfigHook(
        ctx,
        props?.actions?.onChange || null,
        props?.name,
        props?.value,
    )

    const _handleChange = (name, values) => {
        if (!isEmpty(ctx.__value)) {
            if (nameOfChange) {
                ctx.__actions[nameOfChange](name, values)
            } else {
                ctx.__handleChange(name, values || '')
            }
        } else {
            actions.onChange(name, values || '')
        }
    }

    return (
        <SelectTreeOption
            className={className}
            id={myId}
            label={label}
            placeholder={placeholder}
            dataValues={dataValue}
            options={!isEmpty(__list) ? _configList(__list) : []}
            handleChoose={(values) => _handleChange(name, values)}
            treeCheckable={treeCheckable}
            required={required}
            disabled={disabled}
        />
    )
}

export default SelectTreeOptionBranchOffice
