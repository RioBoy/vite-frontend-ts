export const TAX_FEE_VALUE: string = 'tax-fee'
export const TAX_FEE_23_VALUE: string = 'withholding-tax23'

export const GROUP_INTERNET_ID: number = 1
export const GROUP_IPTV_ID: number = 2
export const GROUP_SOCIFI_ID: number = 3

export const BILLING_CYCLE_MONTHLY: number = 1
export const BILLING_CYCLE_QUARTERLY: number = 3
export const BILLING_CYCLE_SEMESTERLY: number = 6
export const BILLING_CYCLE_ANNUALLY: number = 12

export const IS_GROUP_TYPE_INTERNET = (group: {
    id: number
    name: string
}): boolean =>
    group?.id === GROUP_INTERNET_ID ||
    group?.name?.toLowerCase().includes('internet')

export const IS_BILLING_CYCLE_MONTHLY = (billingCycle: {
    billEveryNMonth: number
    id: number
    name: string
}): boolean => billingCycle?.billEveryNMonth === BILLING_CYCLE_MONTHLY
