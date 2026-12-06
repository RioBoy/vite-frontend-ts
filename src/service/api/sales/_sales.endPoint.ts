import { objectPathEndPointAPI } from '@/config/base/objectPath.config'
import { BASE_API_SALES_MANAGEMENT } from '@/config/env.config'
import { UrlCRUDType } from '../type/config.type'

const baseAPISales: string = String(BASE_API_SALES_MANAGEMENT)

const baseAPILead: string = baseAPISales + '/leads'
const baseAPILeadComponent: string = baseAPISales + '/components/leads'

// Lead
export const SrvLead: UrlCRUDType = objectPathEndPointAPI(baseAPILead)

// Lead -> Component
export const SrvLeadStatus = baseAPILeadComponent + '/statuses'
