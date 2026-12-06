import { _shapeMethodGetSearch } from '../_config.api'
import { SrvSearchEmployee } from './_humanResource.endPoint'

export const getEmployee = <T extends object>(
    search: T = {} as T,
    tc: string = '',
) => _shapeMethodGetSearch(SrvSearchEmployee, search, tc + 'tcEmployee')
