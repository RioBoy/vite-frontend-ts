import {
    GoogleMapsLocationType,
    GoogleMapsOptionType,
    GoogleMapsSearchType,
} from '../type/googleMaps.type'

export const googleMapsLocationParam: GoogleMapsLocationType = {
    lat: 0,
    lng: 0,
    address: '',
}

export const googleMapsOptionParam: GoogleMapsOptionType = {
    withSearchPlace: true,
    withTargetMarker: true,
    isDisableClickMap: false,
}

export const googleMapsSearchParam: GoogleMapsSearchType = {
    address: '',
}
