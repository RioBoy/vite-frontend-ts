import { APICreatedBy } from './resultAPI.type'

export type ProductAttachment = {
    file: string
    mimeType: string
    type: {
        id: number
        name: string
    }
}

type ProductBillingCycle = {
    billEveryNMonth: number
    discount: number
    id: number
    name: string
}

export type ProductVariantMain = {
    additionalDiscount: number
    alias: string
    billingCycle: ProductBillingCycle
    changeType: {
        id: number
        name: string
    }
    endDate: string
    product: {
        category: {
            id: number
            name: string
        }
        group: {
            id: number
            name: string
        }
        id: number
        monthlyFee: number
        name: string
        uuid: string
    }
    recurringFee: number
    startNewPackageDate: string
    trial: boolean
    uuid: string
}

export type ProductVariantInet = ProductVariantMain & {
    id: number
    markup: number
    productVariantId: number
}

type ProductVariantAddOn = {
    addOnId: number
    additionalDiscount: number
    description: string
    discountType: {
        id: number
        name: string
    }
    fromDate: string
    id: number
    name: string
    toDate: string
}

// Main Type -> Product
export type SearchProductResponse = Partial<
    Pick<APICreatedBy, 'createdAt' | 'createdBy'> & {
        active: boolean
        attachments: ProductAttachment[]
        category: {
            id: number
            name: string
        }
        countProductVariant: number
        description: string
        group: {
            id: number
            name: string
        }
        id: number
        monthlyFee: number
        name: string
        number: string
        score: number
        uuid: string
    }
>

export type SearchProductVariantResponse = Partial<
    Pick<APICreatedBy, 'createdAt' | 'createdBy'> & {
        active: boolean
        addOns: ProductVariantAddOn[]
        additionalDiscount: number
        alias: string
        billNDate: number
        billingCycle: ProductBillingCycle
        branches: {
            assigned: boolean
            code: string
            id: number
            name: string
        }[]
        description: string
        id: number
        includeTax: boolean
        includeTax23: boolean
        markup: number
        networkSetting: {
            id: number
            name: string
        }
        number: string
        product: SearchProductResponse
        recurringFee: number
        setupFee: number
        taxFee: number
        techVisitFree: number
        template: boolean
        uuid: string
    }
>

export type SearchProductVariantProrateResponse = Partial<
    Omit<
        SearchProductVariantResponse,
        | 'active'
        | 'addOns'
        | 'alias'
        | 'billNDate'
        | 'billingCycle'
        | 'branches'
        | 'description'
        | 'id'
        | 'number'
        | 'template'
    > & {
        billingCycle: {
            active: boolean
            billEveryNMonth: number
            description: string
            discount: number
            id: number
            name: string
            score: number
        }
        duplicated: false
        prorate: {
            diffDays: number
            fromDate: string
            prorateAmount: number
            toDate: string
        }
    }
>
