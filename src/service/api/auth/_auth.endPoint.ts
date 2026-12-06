import { BASE_API_AUTH } from '@/config/env.config'

const baseAPIAuth: string = String(BASE_API_AUTH)

// Auth
export const SrvAuthLogin: string = baseAPIAuth + '/login'
export const SrvAuthLogout: string = baseAPIAuth + '/logout'
export const SrvAuthProfile: string = baseAPIAuth + '/profile'
export const SrvAuthRefreshAccess: string = baseAPIAuth + '/refresh-access'
