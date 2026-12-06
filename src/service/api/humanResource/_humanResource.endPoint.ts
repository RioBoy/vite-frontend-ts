import { BASE_API_HR_MANAGEMENT } from '@/config/env.config'

const baseAPIHRManagement = String(BASE_API_HR_MANAGEMENT)

// Employee
export const SrvSearchEmployee = baseAPIHRManagement + '/employees'
