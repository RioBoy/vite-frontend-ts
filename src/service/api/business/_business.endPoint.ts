import { BASE_API_BUSINESS } from '@/config/env.config'

const baseAPIBusiness: string = String(BASE_API_BUSINESS)

const baseAPIProduct: string = baseAPIBusiness + '/products'

const baseAPIProductVariant: string = baseAPIProduct + '/variants'

const baseAPISetting: string = baseAPIBusiness + '/settings'

// Product
export const SrvProduct: string = baseAPIProduct

// Product Variant
export const SrvProductVariant: string = baseAPIProductVariant

// Setting
export const SrvSettingGroupColorMapping: string =
    baseAPISetting + '/colors/groups/mapping'
