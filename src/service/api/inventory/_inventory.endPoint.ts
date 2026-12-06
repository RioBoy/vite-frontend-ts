import { BASE_API_INVENTORY } from '@/config/env.config'

const baseAPIInventory = String(BASE_API_INVENTORY)

export const SrvItemWarehouse = baseAPIInventory + '/items/warehouses'
