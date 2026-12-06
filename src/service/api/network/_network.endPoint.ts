import { BASE_API_NETWORK } from '@/config/env.config'

const baseAPINetwork: string = String(BASE_API_NETWORK)

export const SrvNetworkSetting = baseAPINetwork + '/networksetting/search'

// Coverage
export const SrvCheckCoverageDetail = baseAPINetwork + '/coverage/checkDetail'
