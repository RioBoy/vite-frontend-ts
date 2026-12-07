import { useState, useEffect, useRef, FC, ChangeEvent } from 'react'
import { isEmpty } from 'lodash'
import { X } from 'react-feather'
import {
    useJsApiLoader,
    GoogleMap,
    Marker,
    StandaloneSearchBox,
    Libraries,
} from '@react-google-maps/api'
import { checkRegexLat, checkRegexLng } from '@/helper/regex.helper'
import { GOOGLE_MAP_API_KEY } from '@/config/apiKey.config'
import { Loading } from '@/component/general/TextDefault'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { GoogleMapLogicProps, MarkerType } from './type/misc.type'

const libraries: Libraries = ['places']

const defaultLat: number = -8.6585548
const defaultLng: number = 115.1711182

const GoogleMapLogic: FC<GoogleMapLogicProps> = ({
    lat = 0,
    lng = 0,

    className = '',

    isClearMarker = false,
    isDisableClickMap = false,

    withSearchPlace = true,
    withTargetMarker = true,

    inputLocation = () => {},
}) => {
    const [marker, setMarker] = useState<MarkerType>({
        lat: 0,
        lng: 0,
    })
    const [targetMarker, setTargetMarker] = useState<{
        position: google.maps.LatLng | null
    }>(null)
    const [targetMarkerCoord, setTargetMarkerCoord] = useState<string>('')
    const [coordinateIsValid, setCoordinateIsValid] = useState<boolean>(false)
    const locationInputRef = useRef<google.maps.places.SearchBox | null>(null)

    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: GOOGLE_MAP_API_KEY,
        libraries,
    })

    const location = {
        lat: lat || marker.lat || 0,
        lng: lng || marker.lng || 0,
    }

    const center = {
        lat: location.lat || defaultLat,
        lng: location.lng || defaultLng,
    }

    const _handlePlaceChanged = () => {
        if (locationInputRef.current) {
            const [place] = locationInputRef.current.getPlaces()

            if (place && place.geometry) {
                setMarker({
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng(),
                })

                inputLocation(
                    place.geometry.location.lat(),
                    place.geometry.location.lng(),
                    place.formatted_address || '',
                )
            }
        }
    }

    const _handleValidateTargetMarkerCoordinate = (
        event: ChangeEvent<HTMLInputElement>,
    ) => {
        const target = event.target
        const value = target.value

        let coordinateIsValid = false

        if (!isEmpty(value) && isLoaded) {
            const coordinateArr = value.split(',')
            const validLat = checkRegexLat(coordinateArr[0])
            const validLng = checkRegexLng(coordinateArr[1])
            coordinateIsValid = validLat && validLng
        }

        setTargetMarkerCoord(value)
        setCoordinateIsValid(coordinateIsValid)
    }

    const _handleGetAddressFromLatLng = async (
        lat: number,
        lng: number,
    ): Promise<string> => {
        const geocoder = new google.maps.Geocoder()

        return new Promise((resolve, reject) => {
            geocoder.geocode({ location: { lat, lng } }, (results, status) => {
                if (status === 'OK' && results && results[0]) {
                    resolve(results[0].formatted_address)
                } else {
                    console.error('Geocoder failed due to:', status)
                    resolve('')
                }
            })
        })
    }

    const _handleClickMapMarker = async (e: google.maps.MapMouseEvent) => {
        if (isDisableClickMap) return

        if (e.latLng) {
            const newLat = e.latLng.lat()
            const newLng = e.latLng.lng()

            setMarker({
                lat: newLat,
                lng: newLng,
            })
            inputLocation(
                newLat,
                newLng,
                await _handleGetAddressFromLatLng(newLat, newLng),
            )
            setTargetMarker({
                position: e.latLng,
            })
            setTargetMarkerCoord(`${newLat.toFixed(4)},${newLng.toFixed(4)}`)
            setCoordinateIsValid(true)
        }
    }

    const _handleChangeTargetMarker = async () => {
        if (coordinateIsValid && isLoaded && !isEmpty(targetMarkerCoord)) {
            const coordinateArr = targetMarkerCoord.split(',')
            const latitude = parseFloat(coordinateArr[0])
            const longitude = parseFloat(coordinateArr[1])

            setMarker({
                lat: latitude,
                lng: longitude,
            })
            inputLocation(
                latitude,
                longitude,
                await _handleGetAddressFromLatLng(latitude, longitude),
            )
        }
    }

    const _handleClearTargetMarker = () => {
        setMarker({
            lat: 0,
            lng: 0,
        })
        setTargetMarker(null)
        setTargetMarkerCoord('')
        setCoordinateIsValid(false)
        inputLocation(0, 0, '')
    }

    useEffect(() => {
        if (isLoaded) {
            const input = document.getElementById(
                'place-search-box',
            ) as HTMLInputElement | null

            if (input) {
                const _handleKeyDown = (e: KeyboardEvent) => {
                    if (e.keyCode === 13) {
                        e.preventDefault()
                    }
                }

                input.addEventListener('keydown', _handleKeyDown)

                return () => {
                    input.removeEventListener('keydown', _handleKeyDown)
                }
            }
        }

        if (isClearMarker) {
            setMarker({ lat: 0, lng: 0 })
        }
    }, [isLoaded, isClearMarker])

    if (!isLoaded) {
        return <Loading />
    }

    return (
        <div className="position-relative h-100 w-100">
            <div
                className={joinClassNameHelper(
                    'custom-google-maps',
                    className,
                )}>
                <>
                    {!isEmpty(targetMarker) && withTargetMarker ? (
                        <div className="over-map-transparent w-auto">
                            <div className="row">
                                <div className="md:col-12">
                                    <div className="p-2 over-map-card-white">
                                        <div className="m-1">
                                            <div className="d-flex align-items-center justify-content-between mb-2">
                                                <span className="badge rounded-pill bg-neutral-500 text-neutral-100 ">
                                                    Target
                                                </span>
                                                <X
                                                    size={16}
                                                    className="text-danger-200 cursor-pointer"
                                                    onClick={
                                                        _handleClearTargetMarker
                                                    }
                                                />
                                            </div>

                                            <input
                                                type="text"
                                                id="input-target-marker"
                                                className={
                                                    coordinateIsValid
                                                        ? 'round-input'
                                                        : 'text-danger-200 round-input'
                                                }
                                                value={targetMarkerCoord}
                                                placeholder="ex: -8.6631, 115.1765"
                                                autoComplete="off"
                                                onChange={
                                                    _handleValidateTargetMarkerCoordinate
                                                }
                                            />

                                            {coordinateIsValid ? (
                                                <span
                                                    onClick={
                                                        _handleChangeTargetMarker
                                                    }
                                                    className="cursor-pointer fg-primary fs-14 fw-bold ms-2">
                                                    Go
                                                </span>
                                            ) : null}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : null}

                    {withSearchPlace ? (
                        <StandaloneSearchBox
                            onLoad={(ref) => {
                                if (ref) {
                                    locationInputRef.current = ref
                                }
                            }}
                            onPlacesChanged={_handlePlaceChanged}>
                            <div className="over-map-search">
                                <div className="wp-icon-google"></div>
                                <input
                                    type="text"
                                    className="ps-2"
                                    id="place-search-box"
                                    placeholder="Search place, address..."
                                />
                            </div>
                        </StandaloneSearchBox>
                    ) : null}

                    <GoogleMap
                        center={center}
                        zoom={15}
                        mapContainerStyle={{
                            width: '100%',
                            height: '100%',
                        }}
                        options={{
                            zoomControl: true,
                            mapTypeControl: false,
                            fullscreenControl: true,
                            fullscreenControlOptions: {
                                position:
                                    google.maps.ControlPosition.RIGHT_CENTER,
                            },
                            zoomControlOptions: {
                                position:
                                    google.maps.ControlPosition.RIGHT_CENTER,
                            },
                            streetViewControl: true,
                            streetViewControlOptions: {
                                position:
                                    google.maps.ControlPosition.RIGHT_CENTER,
                            },
                        }}
                        onClick={_handleClickMapMarker}>
                        {!isEmpty(location) && location.lat && location.lng ? (
                            <Marker position={location} />
                        ) : null}
                    </GoogleMap>
                </>
            </div>
        </div>
    )
}

export default GoogleMapLogic
