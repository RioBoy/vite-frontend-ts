import {
    OSM_GEOCODER_LANGUAGE,
    OSM_GEOCODER_SEARCH_LIMIT,
} from '@/config/openStreetMap.config'
import { NominatimPlaceResponse } from '@/type/openStreetMap.type'
import { _shapeMethodGetOSM } from './_openStreetMapConfig.api'
import { SrvOSMReverse, SrvOSMSearch } from './_openStreetMap.endPoint'

export const searchPlaceOSM = (
    query: string = '',
    limit: number = OSM_GEOCODER_SEARCH_LIMIT,
) =>
    _shapeMethodGetOSM<NominatimPlaceResponse[]>(SrvOSMSearch, {
        q: query,
        format: 'jsonv2',
        limit,
        'accept-language': OSM_GEOCODER_LANGUAGE,
    })

export const reversePlaceOSM = (lat: number, lng: number) =>
    _shapeMethodGetOSM<NominatimPlaceResponse>(SrvOSMReverse, {
        lat,
        lon: lng,
        format: 'jsonv2',
        'accept-language': OSM_GEOCODER_LANGUAGE,
    })
