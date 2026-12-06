import { _shapeMethodGet, _shapeMethodPost } from '../_config.api'
import {
    SrvAuthLogin,
    SrvAuthLogout,
    SrvAuthProfile,
    SrvAuthRefreshAccess,
} from './_auth.endPoint'

export const authLogin = <T extends object>(formRequest: T = {} as T) =>
    _shapeMethodPost(SrvAuthLogin, formRequest, false, '', false)

export const authLogout = () => _shapeMethodPost(SrvAuthLogout)

export const authGetProfile = () => _shapeMethodGet(SrvAuthProfile)

export const authRefreshAccess = () => _shapeMethodPost(SrvAuthRefreshAccess)
