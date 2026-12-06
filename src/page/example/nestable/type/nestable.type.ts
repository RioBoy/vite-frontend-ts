export interface CategoryItemProps {
    name?: string
    isAction?: boolean
    isLoading?: boolean
}

export interface CategoryProps {
    item: CategoryItemProps
    collapseIcon?: React.ReactNode
    depth?: number
    index?: number
}
