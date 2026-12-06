import { _shapeMethodGetSearch } from '../_config.api'
import { SrvItemWarehouse } from './_inventory.endPoint'

export const getItemWarehouse = <T extends object>(
    search: T = {} as T,
    tokenCancel: string = '',
) =>
    _shapeMethodGetSearch(
        SrvItemWarehouse,
        search,
        tokenCancel + 'tcGetItemWarehouse',
    )
