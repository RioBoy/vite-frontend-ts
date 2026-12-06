import {
    BUILD_DEVELOPMENT,
    BUILD_PRODUCTION,
    BUILD_STAGING,
    MODE_ENV,
} from '@/config/env.config'

export const checkENVMode = (mode: string): boolean => MODE_ENV === mode

export const isBuildDevelopment = checkENVMode(BUILD_DEVELOPMENT)
export const isBuildStaging = checkENVMode(BUILD_STAGING)
export const isBuildProduction = checkENVMode(BUILD_PRODUCTION)
