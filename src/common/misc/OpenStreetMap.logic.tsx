import {
    ChangeEvent,
    FC,
    FormEvent,
    useEffect,
    useId,
    useRef,
    useState,
} from 'react'
import { isEmpty } from 'lodash'
import { Maximize2, Minimize2, X } from 'react-feather'
import L from 'leaflet'
import {
    MapContainer,
    Marker,
    TileLayer,
    ZoomControl,
    useMap,
    useMapEvents,
} from 'react-leaflet'
import IconMarker from 'leaflet/dist/images/marker-icon.png'
import IconMarkerRetina from 'leaflet/dist/images/marker-icon-2x.png'
import IconMarkerShadow from 'leaflet/dist/images/marker-shadow.png'
import { OSM_TILE_URL } from '@/config/env.config'
import {
    OSM_DEFAULT_LAT,
    OSM_DEFAULT_LNG,
    OSM_DEFAULT_ZOOM,
    OSM_TILE_ATTRIBUTION,
} from '@/config/openStreetMap.config'
import { checkRegexLat, checkRegexLng } from '@/helper/regex.helper'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import {
    reversePlaceOSM,
    searchPlaceOSM,
} from '@/service/api/openStreetMap/openStreetMap.api'
import { NominatimPlaceResponse } from '@/type/openStreetMap.type'
import {
    MarkerType,
    OpenStreetMapClickHandlerProps,
    OpenStreetMapLogicProps,
    OpenStreetMapRecenterProps,
} from './type/misc.type'

// Ikon default Leaflet tidak ter-resolve oleh Vite, jadi diimpor manual
const markerIcon = L.icon({
    iconUrl: IconMarker,
    iconRetinaUrl: IconMarkerRetina,
    shadowUrl: IconMarkerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    shadowSize: [41, 41],
})

const _getAddressFromLatLng = async (
    lat: number,
    lng: number,
): Promise<string> => {
    try {
        const res = await reversePlaceOSM(lat, lng)

        return res.data?.display_name || ''
    } catch (error) {
        console.error('Reverse geocoding failed:', error)

        return ''
    }
}

const _searchPlaces = async (
    query: string,
): Promise<NominatimPlaceResponse[]> => {
    const res = await searchPlaceOSM(query)

    return res.data || []
}

const OpenStreetMapClickHandler: FC<OpenStreetMapClickHandlerProps> = ({
    isDisable = false,
    actions,
}) => {
    useMapEvents({
        click: (event) => {
            if (!isDisable) {
                actions.click(event.latlng.lat, event.latlng.lng)
            }
        },
    })

    return null
}

const OpenStreetMapRecenter: FC<OpenStreetMapRecenterProps> = ({
    lat,
    lng,
}) => {
    const map = useMap()

    useEffect(() => {
        map.setView([lat, lng], map.getZoom())
    }, [map, lat, lng])

    return null
}

// Leaflet menghitung ukuran peta saat pertama dibuat. Jika container berubah ukuran
// (modal baru tampil, tab berpindah, fullscreen), ukuran perlu dihitung ulang.
const OpenStreetMapAutoResize = () => {
    const map = useMap()

    useEffect(() => {
        const observer = new ResizeObserver(() => map.invalidateSize())

        observer.observe(map.getContainer())

        return () => observer.disconnect()
    }, [map])

    return null
}

const OpenStreetMapLogic: FC<OpenStreetMapLogicProps> = ({
    lat = 0,
    lng = 0,

    className = '',

    isClearMarker = false,
    isDisableClickMap = false,

    withSearchPlace = true,
    withTargetMarker = true,
    withFullscreen = true,

    inputLocation = () => {},

    children = null,
}) => {
    const uniqueId = useId()
    const wrapperRef = useRef<HTMLDivElement>(null)

    const [isFullscreen, setIsFullscreen] = useState<boolean>(false)

    const [marker, setMarker] = useState<MarkerType>({
        lat: 0,
        lng: 0,
    })
    const [isShowTarget, setIsShowTarget] = useState<boolean>(false)
    const [targetMarkerCoord, setTargetMarkerCoord] = useState<string>('')
    const [coordinateIsValid, setCoordinateIsValid] = useState<boolean>(false)

    const [searchQuery, setSearchQuery] = useState<string>('')
    const [searchResults, setSearchResults] = useState<
        NominatimPlaceResponse[]
    >([])
    const [isSearching, setIsSearching] = useState<boolean>(false)
    const [isSearchEmpty, setIsSearchEmpty] = useState<boolean>(false)

    const location = {
        lat: lat || marker.lat || 0,
        lng: lng || marker.lng || 0,
    }

    const center = {
        lat: location.lat || OSM_DEFAULT_LAT,
        lng: location.lng || OSM_DEFAULT_LNG,
    }

    const _handleSetLocation = async (
        newLat: number,
        newLng: number,
        address?: string,
    ) => {
        setMarker({ lat: newLat, lng: newLng })
        inputLocation(
            newLat,
            newLng,
            address ?? (await _getAddressFromLatLng(newLat, newLng)),
        )
    }

    const _handleSubmitSearch = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (isEmpty(searchQuery.trim())) return

        setIsSearching(true)
        setIsSearchEmpty(false)

        try {
            const results = await _searchPlaces(searchQuery.trim())

            setSearchResults(results)
            setIsSearchEmpty(isEmpty(results))
        } catch (error) {
            console.error('Search place failed:', error)
            setSearchResults([])
            setIsSearchEmpty(true)
        }

        setIsSearching(false)
    }

    const _handleSelectPlace = (place: NominatimPlaceResponse) => {
        setSearchResults([])
        setSearchQuery(place.display_name)

        _handleSetLocation(
            parseFloat(place.lat),
            parseFloat(place.lon),
            place.display_name,
        )
    }

    const _handleClickMap = (newLat: number, newLng: number) => {
        setIsShowTarget(true)
        setTargetMarkerCoord(`${newLat.toFixed(4)},${newLng.toFixed(4)}`)
        setCoordinateIsValid(true)

        _handleSetLocation(newLat, newLng)
    }

    const _handleValidateTargetMarkerCoordinate = (
        event: ChangeEvent<HTMLInputElement>,
    ) => {
        const value = event.target.value
        const coordinateArr = value.split(',')

        setTargetMarkerCoord(value)
        setCoordinateIsValid(
            !isEmpty(value) &&
                checkRegexLat(coordinateArr[0]?.trim()) &&
                checkRegexLng(coordinateArr[1]?.trim()),
        )
    }

    const _handleChangeTargetMarker = () => {
        if (coordinateIsValid && !isEmpty(targetMarkerCoord)) {
            const coordinateArr = targetMarkerCoord.split(',')

            _handleSetLocation(
                parseFloat(coordinateArr[0]),
                parseFloat(coordinateArr[1]),
            )
        }
    }

    const _handleClearTargetMarker = () => {
        setMarker({ lat: 0, lng: 0 })
        setIsShowTarget(false)
        setTargetMarkerCoord('')
        setCoordinateIsValid(false)
        inputLocation(0, 0, '')
    }

    useEffect(() => {
        if (isClearMarker) {
            setMarker({ lat: 0, lng: 0 })
            setSearchQuery('')
            setSearchResults([])
            setIsSearchEmpty(false)
        }
    }, [isClearMarker])

    const _handleToggleFullscreen = () => {
        if (document.fullscreenElement) {
            document.exitFullscreen()
        } else {
            wrapperRef.current?.requestFullscreen()
        }
    }

    useEffect(() => {
        const _handleFullscreenChange = () =>
            setIsFullscreen(document.fullscreenElement === wrapperRef.current)

        document.addEventListener('fullscreenchange', _handleFullscreenChange)

        return () =>
            document.removeEventListener(
                'fullscreenchange',
                _handleFullscreenChange,
            )
    }, [])

    return (
        <div
            ref={wrapperRef}
            className="position-relative h-100 w-100 open-street-map-wrapper">
            <div
                className={joinClassNameHelper(
                    'custom-google-maps custom-open-street-map',
                    className,
                )}>
                {withFullscreen ? (
                    <button
                        type="button"
                        className="over-map-fullscreen"
                        title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                        onClick={_handleToggleFullscreen}>
                        {isFullscreen ? (
                            <Minimize2 size={16} />
                        ) : (
                            <Maximize2 size={16} />
                        )}
                    </button>
                ) : null}

                {isShowTarget && withTargetMarker ? (
                    <div className="over-map-transparent w-auto">
                        <div className="p-2 over-map-card-white">
                            <div className="m-1">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                    <span className="badge rounded-pill bg-neutral-500 text-neutral-100">
                                        Target
                                    </span>
                                    <X
                                        size={16}
                                        className="text-danger-200 cursor-pointer"
                                        onClick={_handleClearTargetMarker}
                                    />
                                </div>

                                <input
                                    type="text"
                                    id={uniqueId + '-target-marker'}
                                    className={joinClassNameHelper(
                                        'round-input',
                                        coordinateIsValid
                                            ? ''
                                            : 'text-danger-200',
                                    )}
                                    value={targetMarkerCoord}
                                    placeholder="ex: -8.6631, 115.1765"
                                    autoComplete="off"
                                    onChange={
                                        _handleValidateTargetMarkerCoordinate
                                    }
                                />

                                {coordinateIsValid ? (
                                    <span
                                        onClick={_handleChangeTargetMarker}
                                        className="cursor-pointer fg-primary fs-14 fw-bold ms-2">
                                        Go
                                    </span>
                                ) : null}
                            </div>
                        </div>
                    </div>
                ) : null}

                {withSearchPlace ? (
                    <div className="over-map-search-wrapper">
                        <form
                            className="over-map-search"
                            onSubmit={_handleSubmitSearch}>
                            <div className="wp-icon-google"></div>
                            <input
                                type="text"
                                className="ps-2"
                                id={uniqueId + '-place-search'}
                                placeholder="Search place, address... (Enter)"
                                autoComplete="off"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </form>

                        {isSearching ||
                        isSearchEmpty ||
                        !isEmpty(searchResults) ? (
                            <div className="over-map-search-result">
                                {isSearching ? (
                                    <p className="fs-12 text-neutral-300 mb-0 p-2">
                                        Searching...
                                    </p>
                                ) : isSearchEmpty ? (
                                    <p className="fs-12 text-neutral-300 mb-0 p-2">
                                        Place not found
                                    </p>
                                ) : (
                                    searchResults.map((vm) => (
                                        <button
                                            key={vm.place_id}
                                            type="button"
                                            className="over-map-search-result-item"
                                            onClick={() =>
                                                _handleSelectPlace(vm)
                                            }>
                                            {vm.display_name}
                                        </button>
                                    ))
                                )}
                            </div>
                        ) : null}
                    </div>
                ) : null}

                <MapContainer
                    center={[center.lat, center.lng]}
                    zoom={OSM_DEFAULT_ZOOM}
                    zoomControl={false}
                    className="h-100 w-100">
                    <TileLayer
                        url={OSM_TILE_URL}
                        attribution={OSM_TILE_ATTRIBUTION}
                    />

                    <ZoomControl position="bottomleft" />

                    <OpenStreetMapClickHandler
                        isDisable={isDisableClickMap}
                        actions={{ click: _handleClickMap }}
                    />

                    <OpenStreetMapRecenter lat={center.lat} lng={center.lng} />

                    <OpenStreetMapAutoResize />

                    {location.lat && location.lng ? (
                        <Marker
                            position={[location.lat, location.lng]}
                            icon={markerIcon}
                        />
                    ) : null}

                    {children}
                </MapContainer>
            </div>
        </div>
    )
}

export default OpenStreetMapLogic
