import { _shapeMethodGet, _shapeObjectMethodCRUD } from '../_config.api'
import { SrvLead, SrvLeadStatus } from './_sales.endPoint'

// Lead
export const apiLead = { ..._shapeObjectMethodCRUD(SrvLead) }

// Lead -> Component
export const listLeadStatus = () =>
    _shapeMethodGet(SrvLeadStatus, 'tcGetListLeadStatus')
