import { _shapeMethodGetSearch } from '../_config.api'
import { SrvProductVariant } from './_business.endPoint'

export const listProductVariant = <T extends object>(
    search: T = {} as T,
    tc: string = 'tcGetProductVariant',
) => _shapeMethodGetSearch(SrvProductVariant, { ...search }, tc)
