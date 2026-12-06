import { _shapeMethodGetSearch, _shapeMethodPost } from '../_config.api'
import { SrvCheckCoverageDetail, SrvNetworkSetting } from './_network.endPoint'

export const listNetworkSetting = <T extends object>(
    search: T = {} as T,
    tokenCancel: string = '',
) => _shapeMethodGetSearch(SrvNetworkSetting, search, tokenCancel)

// Coverage
export const checkCoverageDetail = <T extends object>(
    formRequest: T = {} as T,
    tc: string = '',
) =>
    _shapeMethodPost(
        SrvCheckCoverageDetail,
        formRequest,
        false,
        tc + 'tcGetCheckCoverageDetail',
    )
