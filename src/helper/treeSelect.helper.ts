export type TreeNodeType<T = unknown> = T & {
    id: string | number
    subs?: TreeNodeType<T>[]
}

export type DataValueType = string | number

export const getSelectedIds = (
    node: TreeNodeType,
    dataValues: DataValueType[],
): DataValueType[] => {
    let ids: DataValueType[] = []

    if (dataValues.includes(node.id)) {
        ids.push(node.id)

        if (node.subs) {
            node.subs.forEach((sub) => {
                ids = ids.concat(getSelectedIds(sub, dataValues))
            })
        }
    } else if (node.subs) {
        node.subs.forEach((sub) => {
            ids = ids.concat(getSelectedIds(sub, dataValues))
        })
    }

    return ids
}

export const findSelectedData = (
    configList: TreeNodeType[],
    dataValues: DataValueType[],
): DataValueType[] => {
    let selectedIds: DataValueType[] = []

    configList.forEach((node) => {
        if (
            dataValues.includes(node.id) ||
            (node.subs && node.subs.some((sub) => dataValues.includes(sub.id)))
        ) {
            selectedIds = selectedIds.concat(getSelectedIds(node, dataValues))
        }
    })

    return [...new Set(selectedIds)]
}
