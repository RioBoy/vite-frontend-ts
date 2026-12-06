import { BASE_API_CUSTOMER } from '@/config/env.config'

const baseAPICustomer: string = String(BASE_API_CUSTOMER)

const baseAPIServiceLocation: string = baseAPICustomer + '/service-locations'

// Service Location
export const SrvServiceLocation: string = baseAPIServiceLocation
