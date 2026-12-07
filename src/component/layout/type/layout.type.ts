import { ReactElement, ReactNode } from 'react'

// Main Menu
export interface labelSectionProps {
    name: string
}

export interface mainMenuProps {
    idDataBsParent?: string
}

export interface linkMenuProps {
    name: string
    to?: string
    icon?: ReactNode
    isPathActive?: boolean
}

export interface linkSubMenuProps {
    name: string
    to?: string
}

export interface menuDropdownProps extends linkMenuProps {
    children?: ReactNode
    idControl?: string
    subMenus?: linkSubMenuProps[]
    idDataBsParent?: string
}

export interface ShortAddObject {
    name: string
    url: string
    icon: ReactElement
    shortCut?: string[]
}

// Create Portal
export interface CreatePortalLayoutProps {
    children: ReactNode
    isUseBody?: boolean
}
// Navbar
export interface NavbarProps {
    title?: string
}

// Page Coming Soon
export interface PageComingSoonProps {
    className?: string
    classNameText?: string
}

// Sidebar Second
export interface SidebarSecondLayoutProps {
    title?: string
    isUseActionElement?: boolean
    titleActionElement?: string
    actionsElement?: {
        handleClick?: () => void
    }
    isUseAdvanceSearch?: boolean
    search?: object | any
    formAdvanceSearch?: object
    countAdvance?: number
    isUseSearch?: boolean
    isUseDefaultDateRange?: boolean
    isBranchOffice?: boolean
    actionsAdvanceSearch?: {
        handlePagination?: () => void
        handleClear?: () => void
        handleChange?: (name?: string, value?: any) => void
        handleCountAdvance?: (count?: number) => void
        handleSetIsUseSearch?: (isUse?: boolean) => void
        handleClearCount?: () => void
        handleGetPrevSearch?: (search) => void
    }
    isUsePrevState?: boolean
    advanceSearchContent?: ReactNode
    children: ReactNode
}

// Suspense Layout
export interface SuspenseLayoutProps {
    children: ReactNode
    titlePage?: string
    titleNavbar?: string
    permission?: string
    role?: string
    isOtherCheckBy?: string | OtherCheckByFn
    isCheckPermission?: boolean
}

// Wrap Permission
export type OtherCheckByType = {
    roles: Record<string, boolean>
    permissions: Record<string, boolean>
}

export type OtherCheckByFn = (ctx: OtherCheckByType) => boolean

export interface WrapPermissionLayoutProps {
    children: ReactNode
    permission: string
    role: string
    isOtherCheckBy: string | OtherCheckByFn
}
