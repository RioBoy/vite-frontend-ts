// types.ts
export interface APIResponse {
    result: any
    [key: string]: any // Untuk menangani properti lain yang mungkin ada
}

export interface APICreatedBy {
    createdBy: string
    createdAt: string
    updatedBy: string
    updatedAt: string
    deletedBy: string
    deletedAt: string
    approvedBy: string
    approvedAt: string
    closedBy: string
    closedAt: string
    notesUpdatedBy: string
    notesUpdatedAt: string
    lockedAt: string
    lockedBy: string
    unlockedAt: string
    unlockedBy: string
    statedAt: string
    statedBy: string
    voidedAt: string
    voidedBy: string
    cancelledAt: string
    cancelledBy: string
    emailSentAt: string
    emailSentBy: string
}

export type APIDefaultData<T extends string | number = number> = {
    id: T
    name: string
}

export type APIDefaultPagination = Partial<{
    count: number
    currentPage: number
    links: {
        next: number
        previous: number
    }
    perPage: number
    total: number
    totalPage: number
}>
