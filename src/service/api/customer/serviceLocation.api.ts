import { _shapeMethodGetSearch } from '../_config.api'
import { SrvServiceLocation } from './_customer.endPoint'

export const getServiceLocation = <T extends object>(
    search: T = {} as T,
    tc = 'tcGetServiceLoc',
) => _shapeMethodGetSearch(SrvServiceLocation, search, tc)
