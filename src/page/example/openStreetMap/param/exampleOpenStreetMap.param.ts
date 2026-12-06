import {
    OpenStreetMapLocationType,
    OpenStreetMapOptionType,
    OpenStreetMapSearchType,
} from '../type/exampleOpenStreetMap.type'

export const openStreetMapLocationParam: OpenStreetMapLocationType = {
    lat: 0,
    lng: 0,
    address: '',
}

export const openStreetMapOptionParam: OpenStreetMapOptionType = {
    withSearchPlace: true,
    withTargetMarker: true,
    isDisableClickMap: false,
}

export const openStreetMapSearchParam: OpenStreetMapSearchType = {
    query: '',
}
