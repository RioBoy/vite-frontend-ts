import { _shapeMethodGet } from '../_config.api'
import { SrvSettingGroupColorMapping } from './_business.endPoint'

export const getSettingGroupColorMapping = () =>
    _shapeMethodGet(SrvSettingGroupColorMapping)
