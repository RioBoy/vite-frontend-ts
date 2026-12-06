import { BASE_API_OSM_GEOCODER } from '@/config/env.config'

const baseAPIOSMGeocoder: string = String(BASE_API_OSM_GEOCODER)

// Geocoder (Nominatim)
export const SrvOSMSearch: string = baseAPIOSMGeocoder + '/search'
export const SrvOSMReverse: string = baseAPIOSMGeocoder + '/reverse'
