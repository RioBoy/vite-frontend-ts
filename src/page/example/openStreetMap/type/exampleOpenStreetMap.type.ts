export type OpenStreetMapLocationType = {
    lat: number
    lng: number
    address: string
}

export type OpenStreetMapOptionType = {
    withSearchPlace: boolean
    withTargetMarker: boolean
    isDisableClickMap: boolean
}

export type OpenStreetMapSearchType = {
    query: string
}

export type CardSelectedLocationProps = {
    location: OpenStreetMapLocationType
    className?: string
    actions?: {
        openMap: () => void
        clear: () => void
    }
}

export type CardSearchAddressProps = {
    className?: string
    actions: {
        select: (lat: number, lng: number, address: string) => void
    }
}
