import { _shapeMethodGet, _shapeMethodGetSearch } from '../_config.api'
import { SrvProduct } from './_business.endPoint'

export const listProduct = <T extends object>(
    search: T = {} as T,
    tc: string = 'tcGetProduct',
) => _shapeMethodGetSearch(SrvProduct, search, tc)
