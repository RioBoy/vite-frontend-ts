import { APICreatedBy } from './resultAPI.type'

export type ItemWarehouseManualType = SearchItemResponse & { uniqueId: string }

// Main Type -> Item Warehouse
export type SearchItemResponse = Partial<
    Pick<APICreatedBy, 'createdAt'> & {
        id: number
        warehouse: {
            id: number
            name: string
            companyOfficeId: number
        }
        orderType: {
            name: string
            display: string
        }
        sellingPrice: number
        sellingPriceFormat: string
        sellingPriceWithTax: number
        sellingPriceWithTaxFormat: string
        location: null
        assignedBy: string
        activatedAt: string
        archivedAt: string
        SKU: string
        name: string
        description: string
        category: {
            id: number
            name: string
        }
        brand: {
            id: number
            name: string
        }
        unit: {
            id: number
            name: string
            type: {
                name: string
                display: string
            }
        }
        sellingPriceIncludedTax: boolean
        trackSerialNumbers: boolean
        forSale: boolean
        tax: {
            id: number
            name: string
            percentage: number
        }
        photo: string
        quantity: {
            stock: string
            allocated: string
            booking: string
            available: string
        }

        // Custom
        label: string
        disabled: boolean
    }
>
