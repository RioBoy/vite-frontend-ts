import { MouseEvent, ReactNode } from 'react'

// Hyper Link
export interface LocalHyperLinkProps {
    url: string
    className?: string
    children?: ReactNode
    isOpenNewTab?: boolean
}

export interface HyperLinkProps {
    // Opsional jika isOverrideUrl (teks aksi tanpa URL)
    url?: string
    className?: string
    children?: ReactNode
    isOpenNewTab?: boolean
    isOverrideUrl?: boolean
    actions?: {
        click: (event: MouseEvent) => void
    }
}

// Preview File Link
export interface PreviewFileLinkProps {
    url: string
    text?: string
    className?: string
    modalId?: string
    modalTitle?: string
    children?: ReactNode
}
