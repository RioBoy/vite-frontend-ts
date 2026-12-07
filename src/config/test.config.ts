import { toLower } from 'lodash'
import { objectStatusStyle } from './objectData.config'
import { ObjStatusStyle } from './type/config.type'

export const CANCEL_LEAD_PROBABILITY_LABEL: string = 'status-red-500'
export const CANCEL_LEAD_PROBABILITY: string = 'Cancel'
export const CONVERTED_LEAD_PROBABILITY_LABEL: string = 'status-green-500'
export const CONVERTED_LEAD_PROBABILITY: string = 'Converted'
export const PENDING_LEAD_PROBABILITY_LABEL: string = 'status-yellow-500'
export const PENDING_LEAD_PROBABILITY: string = 'Pending'

export const CONSIDERATION_LEAD_STATUS_LABEL: string = 'status-blue-500'
export const CONSIDERATION_LEAD_STATUS: string = 'Consideration'
export const SCHEDULED_LEAD_STATUS_LABEL: string = 'status-blue-600'
export const SCHEDULED_LEAD_STATUS: string = 'Scheduled'
export const JUNK_LEAD_STATUS_LABEL: string = 'status-red-800'
export const JUNK_LEAD_STATUS: string = 'Junk'
export const FCB_LEAD_STATUS_LABEL: string = 'status-blue-800'
export const FCB_LEAD_STATUS: string = 'FCB - Future Call Back'
export const QUALIFIED_LEAD_STATUS_LABEL: string = 'status-green-600'
export const QUALIFIED_LEAD_STATUS: string = 'Qualified'
export const NI_LEAD_STATUS_LABEL: string = 'status-orange-800'
export const NI_LEAD_STATUS: string = 'NI - Not Interested'
export const OUT_COVER_LEAD_STATUS_LABEL: string = 'status-red-400'
export const OUT_COVER_LEAD_STATUS: string = 'Out Cover'
export const NOT_RESPONSE_LEAD_STATUS_LABEL: string = 'status-pink-800'
export const NOT_RESPONSE_LEAD_STATUS: string = 'Not Response'
export const PENDING_LEAD_STATUS_LABEL: string = 'status-yellow-500'
export const PENDING_LEAD_STATUS: string = 'Pending'
export const CANCEL_LEAD_STATUS_LABEL: string = 'status-red-500'
export const CANCEL_LEAD_STATUS: string = 'Cancel'
export const KALIMANTAN_LEAD_STATUS_LABEL: string = 'status-red-500' // need change
export const KALIMANTAN_LEAD_STATUS: string = 'Kalimantan'

export const leadStatusProbability: Record<number, ObjStatusStyle> = {
    [CANCEL_LEAD_PROBABILITY_LABEL]: objectStatusStyle('status-red-500'),
    [CONVERTED_LEAD_PROBABILITY_LABEL]: objectStatusStyle(
        'text-white-full status-green-500',
    ),
    [PENDING_LEAD_PROBABILITY_LABEL]: objectStatusStyle('status-yellow-500'),
}

export const leadStatusStyle: Record<number, ObjStatusStyle> = {
    [CONSIDERATION_LEAD_STATUS_LABEL]: objectStatusStyle('status-blue-500'),
    [SCHEDULED_LEAD_STATUS_LABEL]: objectStatusStyle('status-blue-600'),
    [JUNK_LEAD_STATUS_LABEL]: objectStatusStyle('status-red-800'),
    [FCB_LEAD_STATUS_LABEL]: objectStatusStyle('status-blue-800'),
    [QUALIFIED_LEAD_STATUS_LABEL]: objectStatusStyle('status-green-600'),
    [NI_LEAD_STATUS_LABEL]: objectStatusStyle('status-orange-800'),
    [OUT_COVER_LEAD_STATUS_LABEL]: objectStatusStyle(
        'text-white-full status-red-400',
    ),
    [NOT_RESPONSE_LEAD_STATUS_LABEL]: objectStatusStyle('status-pink-800'),
    [PENDING_LEAD_STATUS_LABEL]: objectStatusStyle('status-yellow-500'),
    [CANCEL_LEAD_STATUS_LABEL]: objectStatusStyle('status-red-500'),
    [KALIMANTAN_LEAD_STATUS_LABEL]: objectStatusStyle('status-red-500'), // need change
}

export const combinePhoneNumber = (
    phoneNumber: string = '',
    phoneCode: string = '',
): string =>
    phoneNumber ? `${phoneCode ? `${phoneCode} ` : ''}${phoneNumber || ''}` : ''

export function IS_CONVERTED_LEAD(statusName = '') {
    return toLower(statusName) === 'converted'
}
