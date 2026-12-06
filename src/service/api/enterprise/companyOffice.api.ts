import { _shapeMethodGetSearch } from '../_config.api'
import { SrvCompanyOffice } from './_enterprise.endPoint'

export const getCompanyOffice = <T extends object>(
    search: T = {} as T,
    tc: string = 'tcGetCompanyOffice',
) => _shapeMethodGetSearch(SrvCompanyOffice, search, tc)
