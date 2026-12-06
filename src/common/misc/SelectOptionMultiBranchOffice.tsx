import { FC } from 'react'
import { isEmpty, remove } from 'lodash'
import FormCheckbox from '@/component/form/FormCheckbox'
import { BtnCircleRemove } from '@/component/general/Button'
import SelectOptionBranchOffice from '@/common/dataForm/SelectOptionBranchOffice'
import { SelectOptionMultiBranchOfficeProps } from './type/misc.type'

const SelectOptionMultiBranchOffice: FC<SelectOptionMultiBranchOfficeProps> = (
    props,
) => {
    const {
        name = 'branches',
        nameOfChange = 'chooseBranchOffice',

        branchIds = [],
        branchOffices = [],
        currentList = [],

        isUseLabel = true,
        isShowCheckedAll = false,
        isCheckedAll = false,
        required = false,

        actions = {
            addOffice: () => {},
            removeOffice: () => {},
            checkedAll: () => {},
        },
    } = props

    return (
        <>
            <SelectOptionBranchOffice
                label={isUseLabel ? 'Branch Office' : ''}
                name={name}
                actions={{
                    [nameOfChange]: (selected) => actions.addOffice(selected),
                }}
                nameOfChange={nameOfChange}
                isOnlyChoose
                branchIds={branchIds}
                others={{
                    maxMenuHeight: 180,
                }}
                required={required}
            />

            {isShowCheckedAll ? (
                <FormCheckbox
                    id="checkedAllBranch"
                    label="Select All Branch"
                    defaultChecked={isCheckedAll}
                    isDefault
                    change={() => actions.checkedAll(currentList)}
                    className={!isEmpty(branchOffices) ? 'mb-0' : 'mb-3'}
                    classNameLabel="cursor-pointer"
                    other={{
                        disabled: !currentList.length,
                    }}
                />
            ) : null}

            {branchOffices.length ? (
                <div className="row max-h-dropdown-180 my-4">
                    {branchOffices.map((vm, idxBranch) => (
                        <div className="col-md-12" key={idxBranch}>
                            <div className="border-bottom border-dashed b-rad-4 p-2">
                                <div className="d-flex">
                                    <div className="w-75">
                                        <div className="d-flex align-items-center gap-3">
                                            {vm?.label}
                                        </div>
                                    </div>

                                    <BtnCircleRemove
                                        className="ms-auto"
                                        actions={{
                                            remove: () =>
                                                actions.removeOffice(vm.value),
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : null}
        </>
    )
}

export default SelectOptionMultiBranchOffice
