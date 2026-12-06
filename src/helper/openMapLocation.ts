const googleMapURL: string = 'https://www.google.com/maps/search/?api=1&query='

export const openMapLocationBlank = (
    latitude: string | number = 0,
    longitude: string | number = 0,
) => {
    const coordinate: string | any = latitude + ',' + longitude
    window.open(googleMapURL + coordinate, '_blank')
}

export const openMapLocationBlankString = (location: string) => {
    window.open(googleMapURL + location, '_blank')
}

const openStreetMapURL: string = 'https://www.openstreetmap.org/'

export const openOSMLocationBlank = (
    latitude: string | number = 0,
    longitude: string | number = 0,
    zoom: number = 17,
) => {
    window.open(
        `${openStreetMapURL}?mlat=${latitude}&mlon=${longitude}#map=${zoom}/${latitude}/${longitude}`,
        '_blank',
    )
}
