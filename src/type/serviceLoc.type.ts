import { PriorityColor, PriorityResponse } from './priority.type'
import { ProductVariantInet } from './product.type'
import { APICreatedBy } from './resultAPI.type'

export type LifespanServiceLocUnit = 'year' | 'month' | 'day'

// Customer
export type CustomerSearchServiceLocation = {
    fullName: string
    id: number
    isDemo: boolean
    number: string
    priority: Pick<PriorityResponse, 'color' | 'id' | 'name'>
    priorityScore: number
    uuid: string
}

// Status
export type StatusServiceLocation = {
    color: PriorityColor
    id: number
    name: string
}

// Main Type
export type SearchServiceLocationResponse = Partial<
    Pick<APICreatedBy, 'createdAt' | 'createdBy'> & {
        address: string
        branch: {
            id: number
            name: string
        }
        circuitId: string
        creditBalance: number
        customer: CustomerSearchServiceLocation
        dueNDate: string
        email: string
        expiryDate: string
        freeOfCharge: boolean
        freeOfChargeNotes: string
        fromChangeOwnership: boolean
        graceDate: string
        id: number
        includeTax: boolean
        includeTax23: boolean
        isLoanedRouter: boolean
        isMutation: boolean
        isNewServiceLocation: boolean
        isRestoration: boolean
        latitude: number
        linkBudget: {
            id: number
            number: string
        }
        locationId: string
        locationNickName: string
        longitude: number
        nextBillDate: string
        notes: string
        paymentBalance: number
        phone: string
        phoneCode: string
        pkp: boolean
        priorityScore: number
        productVariant: ProductVariantInet
        readyToActivation: boolean
        startDate: string
        status: StatusServiceLocation
        uuid: string
    }
>

// Config
export type ConfigTextCircuitID = Partial<{
    fontSize: string
    fontWeight: string
    textColor: string
}>
