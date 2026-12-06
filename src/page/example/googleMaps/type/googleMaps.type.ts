export type GoogleMapsLocationType = {
    lat: number
    lng: number
    address: string
}

export type GoogleMapsOptionType = {
    withSearchPlace: boolean
    withTargetMarker: boolean
    isDisableClickMap: boolean
}

export type GoogleMapsSearchType = {
    address: string
}

export type CardSelectedLocationProps = {
    location: GoogleMapsLocationType
    className?: string
    actions?: {
        openMap: () => void
        clear: () => void
    }
}
