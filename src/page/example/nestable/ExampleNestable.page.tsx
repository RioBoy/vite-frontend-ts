import { useState } from 'react'
import { isEmpty } from 'lodash'
import NestableModule from 'react-nestable'
import cjsDefaultHelper from '@/helper/base/cjsDefault.helper'
import { Loading, NotAvailable } from '@/component/general/TextDefault'
import { categoriesWO } from '@/config/dummy.config'
import PageTitle from '@/component/general/PageTitle'
import CardNavTab from '@/component/card/CardNavTab'
import { objectTab, objectTabContent } from '@/config/objectNavTab.config'
import { CategoryItemProps, CategoryProps } from './type/nestable.type'

const Nestable = cjsDefaultHelper(NestableModule)

const ExampleNestablePage = () => {
    const [isEdit, setIsEdit] = useState(false)
    const [selected, setSelected] = useState({})

    const _handleSetEdit = (isEditStatus = false) => {
        setIsEdit(isEditStatus)
    }

    const _handleSetSelected = (newSelected = {}) => {
        setSelected(newSelected)
    }

    const _handleRemove = (newSelected = {}) => {}

    const _handleToggleAddOrEdit = (newSelected = {}) => {}

    const _handleInitialForm = () => {}

    const _handleCallBack = () => {}

    const _handleCallbackRemove = () => {}

    const _handleDragUpdate = (
        categoryId,
        parentId = '',
        categories,
        dataBefore = [],
    ) => {
        // call API Here
        // example
        // apiComponentWOCategoryUpdateParent(categoryId, { parentId }).then(
        //     (resData) => {
        //        if (isSuccess(resData)) {
        //           __actionSetList(categories)
        //        } else {
        //           __actionSetList(dataBefore)
        //        }
        //     },
        //  )
    }

    const _handleCheckByIndex = (
        dataOriginal: any = {},
        index,
        dataUpdate: any = {},
        allIndex = [],
        allIndexOriginal = [],
    ) => {
        const data: any = { ...dataOriginal }
        const newAllIndex = allIndex
        const targetPath = allIndexOriginal

        if (data.children[index].id === dataUpdate.id) {
            data.children[index] = {
                ...data.children[index],
                ...dataUpdate,
            }
            data.children[index].targetPath = targetPath
        } else {
            if (newAllIndex.length > 1) {
                newAllIndex.splice(0, 1)
            }
            const newIndex = newAllIndex[0]
            const newDataOriginal = dataOriginal.children[index]

            _handleCheckByIndex(
                newDataOriginal,
                newIndex,
                dataUpdate,
                newAllIndex,
                targetPath,
            )
        }

        return data
    }

    const _handleLooping = (subs = [], indexParent, parent: any = {}) => {
        return subs.map((e, index) => {
            const newData = { ...e, isAction: true, indexParent: indexParent }
            newData['targetPath'] = [...parent.targetPath]
            newData.targetPath.push(index)
            newData.children = !isEmpty(e.subs)
                ? _handleLooping(e.subs, index, newData)
                : []
            return newData
        })
    }

    const __isLoading = false
    const __list = categoriesWO.result.map((vm, index) => {
        const data: any = {
            ...vm,
            isAction: true,
            isLoading: false,
            targetPath: [],
        }
        data.targetPath.push(index)
        data.children = !isEmpty(vm.subs)
            ? _handleLooping(vm.subs, index, data)
            : []

        return data
    })

    return (
        <>
            <div className="mb-4">
                <PageTitle title="Work Order Setting" />
            </div>

            <CardNavTab
                tabs={[objectTab('Category', 'tabCategory')]}
                tabContents={[
                    objectTabContent(
                        '',
                        <>
                            {__isLoading ? (
                                <Loading />
                            ) : isEmpty(__list) ? (
                                <NotAvailable />
                            ) : (
                                <div className="row">
                                    <div className="md:col">
                                        <Nestable
                                            items={__list}
                                            renderItem={(data) => {
                                                return dataCategory(
                                                    data,
                                                    _handleToggleAddOrEdit,
                                                    _handleRemove,
                                                    true,
                                                    true,
                                                )
                                            }}
                                            className="nested-menu"
                                            onChange={({
                                                dragItem,
                                                items,
                                                targetPath,
                                            }) => {
                                                const newItems = [...items]
                                                const newTargetPath = [
                                                    ...targetPath,
                                                ]
                                                const indexForUpdate = [
                                                    ...targetPath,
                                                ]

                                                const indexPaths = [
                                                    ...targetPath,
                                                ]
                                                indexPaths.splice(-1)
                                                const isSub = indexPaths.length
                                                    ? true
                                                    : false
                                                let parent: any = {}
                                                indexPaths.map((idx) => {
                                                    parent = !isEmpty(parent)
                                                        ? parent.children[idx]
                                                        : items[idx]
                                                })

                                                // update category
                                                const index = indexForUpdate[0]
                                                if (
                                                    newItems[index].id ===
                                                    dragItem.id
                                                ) {
                                                    newItems[index].targetPath =
                                                        newTargetPath
                                                } else {
                                                    const newIndex =
                                                        indexForUpdate.splice(1)
                                                    const newIndexItem =
                                                        newTargetPath[0]

                                                    newItems[index] =
                                                        _handleCheckByIndex(
                                                            newItems[
                                                                newIndexItem
                                                            ],
                                                            newIndex[0],
                                                            dragItem,
                                                            newIndex,
                                                            newTargetPath,
                                                        )
                                                }

                                                _handleDragUpdate(
                                                    dragItem.id,
                                                    isSub ? parent.id : '',
                                                    newItems,
                                                    __list,
                                                )
                                            }}
                                            maxDepth={6}
                                        />
                                    </div>
                                </div>
                            )}
                        </>,
                    ),
                ]}
            />
        </>
    )
}

const dataCategory = (
    { item, collapseIcon, depth, index }: CategoryProps,
    handleEdit: (item?: CategoryItemProps) => void = () => {},
    handleRemoveConfirm: (item?: CategoryItemProps) => void = () => {},
    isEdit: boolean = false,
    isDelete: boolean = false,
) => {
    return (
        <div className="single-item d-flex align-items-center justify-content-between cursor-pointer">
            <div className="label-menu text-gray-600">
                {collapseIcon}
                {item.name}
            </div>

            {item?.isAction && !item?.isLoading && (isEdit || isDelete) ? (
                <div className="action">
                    {isEdit ? (
                        <a
                            className="text-blue-300 cursor-pointer"
                            onClick={(e) => handleEdit(item)}>
                            <span>Edit</span>
                        </a>
                    ) : null}

                    {isDelete ? (
                        <a
                            className="text-danger-200 cursor-pointer"
                            onClick={(e) => handleRemoveConfirm(item)}>
                            <span>Delete</span>
                        </a>
                    ) : null}
                </div>
            ) : null}
        </div>
    )
}

export default ExampleNestablePage
