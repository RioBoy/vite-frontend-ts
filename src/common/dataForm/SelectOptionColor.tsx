import { FC, useEffect, useId, useState } from 'react'
import { isEmpty } from 'lodash'
import SelectOption from '@/component/form/SelectOption'
import { BadgeStatusGeneral } from '@/component/general/Badge'
import { useHookContextForm } from '@/context/Form.context'
import useComponentInputConfigHook from '@/hook/base/useComponentInputConfig.hook'
import useSettingGroupColorMappingStore from '@/store/business/useSettingGroupColorMapping.store'
import {
    backgroundColorAndColorMapping,
    formatGroupOptionColor,
} from '@/helper/color.helper'
import {
    ColorGroupMappingResponse,
    GroupOptionColor,
    SelectedColor,
    SelectOptionColorProps,
} from './type/dataForm.type'

// Style react-select untuk judul grup warna
const groupHeadingStyles = {
    groupHeading: () => ({
        fontWeight: 'bold',
        fontSize: '14px',
        padding: '6px 10px',
        textTransform: 'uppercase',
    }),
}

const formatOptionLabel = (option: SelectedColor) => (
    <div className="d-flex align-items-center gap-2">
        <p className="m-0 p-0">{option.label}</p>-
        <BadgeStatusGeneral
            value={option.label}
            otherStyle={backgroundColorAndColorMapping(option)}
        />
    </div>
)

const SelectOptionColor: FC<SelectOptionColorProps> = (props) => {
    const uniqueId = useId()
    const ctx = useHookContextForm()

    const { __list } = useSettingGroupColorMappingStore({
        isFormatList: false,
    })

    const _configList = (): GroupOptionColor[] =>
        formatGroupOptionColor(__list as ColorGroupMappingResponse[])

    const {
        id = 'select-color' + uniqueId,
        className = '',
        label = 'Color',
        nameOfChange = '',
        placeholder = 'Select color',

        isUseHook = false,

        required = false,
        disabled = false,
        isClearable = true,

        actions = {
            onChange: () => {},
        },

        others = {},
    } = props

    const myId = id || 'select-option-color-' + (props.name || '') + uniqueId

    const { dataValue } = useComponentInputConfigHook(
        ctx,
        props?.actions?.onChange || null,
        props.name,
        props.value,
    )

    const [selectedData, setSelectedData] = useState<SelectedColor | null>(null)

    const _handleSelectData = (data: SelectedColor | null = null) => {
        if (!isEmpty(ctx.__value) && isUseHook) {
            if (nameOfChange) {
                ctx.__actions[nameOfChange](props.name, data?.value, data)
            } else {
                ctx.__handleChange(props.name, data?.value || '')
            }
        } else {
            actions.onChange(props.name, data?.value || '', data)
        }
    }

    useEffect(() => {
        const findData = _configList()
            .flatMap((group) => group.options)
            .find((vm) => vm.value === dataValue)

        setSelectedData(findData || null)
    }, [dataValue, __list])

    return (
        <SelectOption
            className={className}
            label={label}
            id={myId}
            value={selectedData}
            onChange={(data) => _handleSelectData(data)}
            options={_configList()}
            placeholder={placeholder}
            isClearable={isClearable}
            required={required}
            disabled={disabled}
            otherConfigStyles={groupHeadingStyles}
            others={{ formatOptionLabel, ...others }}
        />
    )
}

export default SelectOptionColor
