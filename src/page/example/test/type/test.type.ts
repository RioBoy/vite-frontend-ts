export type TestMainSearchType = {
    fromDate: string
    toDate: string
    companyOfficeIds: number[]
    leadStatusIds: string[]
}

export type TestAdvanceSearchType = {
    leadProbabilityIds: number | string
    leadTypeIds: number | string
    leadChannelIds: number | string
    leadMediaIds: number | string
    leadSourceIds: number | string
    isDuplicate: boolean | number | string
    limit: number | string
}

export interface TestTableDataProps {
    list: any
    isLoading: boolean
}

// Lead Response
export type LeadResponseType = {
    id: number
    number: string
    serviceLocationUUID: string
    serviceLocation: {
        locationId: string
        customerUUID: string
    }
    companyOffice: {
        id: number
        name: string
    }
    fullName: string
    address: string
    phoneCode: string
    phoneNumber: string
    email: string
    generalNotes: string
    leadProbability: {
        id: number
        name: string
        labelColor: string
    }
    leadStatus: {
        id: number
        name: string
        labelColor: string
    }
    leadType: {
        id: number
        name: string
    }
    leadChannel: {
        id: number
        name: string
    }
    leadMedia: {
        id: number
        name: string
    }
    leadSource: {
        id: number
        name: string
    }
    leadProbabilityHistoryNotes: string
    leadStatusHistoryNotes: string
    isDuplicate: boolean
    createdAt: string
    createdByName: string
    updatedAt: string
    updatedByName: string
    salesRepresentative: {
        name: string
    }
    telemarketingRepresentative: object | null
}
