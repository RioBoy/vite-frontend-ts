import { FC, useEffect, useId, useRef, useState } from 'react'
import { isEmpty, isFunction } from 'lodash'
import {
    Libraries,
    StandaloneSearchBox,
    useJsApiLoader,
} from '@react-google-maps/api'
import { useHookContextForm } from '@/context/Form.context'
import useComponentInputConfigHook from '@/hook/base/useComponentInputConfig.hook'
import { GOOGLE_MAP_API_KEY } from '@/config/apiKey.config'
import { Loading } from '@/component/general/TextDefault'
import joinClassNameHelper from '@/helper/base/joinClassName.helper'
import { SearchPlacesProps } from './type/dataForm.type'

const libraries: Libraries = ['places']

const SearchPlaces: FC<SearchPlacesProps> = (props) => {
    const ctx = useHookContextForm()
    const uniqueId = useId()

    const { dataValue } = useComponentInputConfigHook(
        ctx,
        props?.actions?.onChange || null,
        props.name,
        props.value,
    )

    const {
        label = '',
        required = false,
        id = '',
        disabled = false,
        placeholder = 'Search place, address...',
        readOnly = false,
        classNameInput = '',

        isUseHook = false,

        actions = {
            onChange: () => {},
            getCoordinate: (lat, lng) => {},
        },
        other = {},
    } = props

    const _handleChange = (value: string = '') => {
        if (
            isUseHook &&
            isFunction(ctx.__handleChange) &&
            !isEmpty(ctx.__value)
        ) {
            ctx.__handleChange(props.name, value)
        } else {
            isFunction(actions.onChange)
                ? actions.onChange(props.name, value)
                : null
        }
    }

    const idInput = (id || uniqueId) + 'search-place'

    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: GOOGLE_MAP_API_KEY,
        libraries,
    })

    const [addressLoc, setAddressLoc] = useState<string>('')
    const [isAutoInput, setIsAutoInput] = useState<boolean>(true)

    const locationInputRef = useRef<google.maps.places.SearchBox | null>(null)

    const _handleSetAddressLoc = (val: string = '') => {
        setAddressLoc(val)
        _handleChange(val)
    }

    const getGeocoderLocation = async (lat: number, lng: number) => {
        const geocoder = new window.google.maps.Geocoder()
        const response = await geocoder.geocode({
            location: { lat, lng },
        })

        return response.results[0]
    }

    const _handlePlaceChanged = () => {
        if (locationInputRef.current) {
            const [place] = locationInputRef.current.getPlaces()

            _handleSetAddressLoc(place.formatted_address || '')

            if (props.withGetAddress) {
                getGeocoderLocation(
                    place.geometry.location.lat(),
                    place.geometry.location.lng(),
                ).then((response) => {
                    actions.getCoordinate(
                        place.geometry.location.lat(),
                        place.geometry.location.lng(),
                        response,
                    )
                })
                return
            } else {
                actions.getCoordinate(
                    place.geometry.location.lat(),
                    place.geometry.location.lng(),
                )
            }
        }
    }

    useEffect(() => {
        if (isLoaded) {
            const input = document.getElementById(idInput)
            input.addEventListener('keydown', function (e) {
                if (e.keyCode === 13) {
                    e.preventDefault()
                }
            })
        }
    }, [isLoaded])

    useEffect(() => {
        if (dataValue && isAutoInput) {
            setAddressLoc(dataValue)
            setIsAutoInput(false)
        }
    }, [dataValue])

    return (
        <>
            {!isLoaded ? (
                <Loading />
            ) : (
                <StandaloneSearchBox
                    onLoad={(ref) => (locationInputRef.current = ref)}
                    onPlacesChanged={_handlePlaceChanged}>
                    <div className="form-group">
                        {label ? (
                            <label htmlFor={idInput} className="form-label">
                                {label}
                                <span className="text-danger-200 fs-16">
                                    {required ? '*' : ''}
                                </span>
                            </label>
                        ) : null}

                        <input
                            type="search"
                            value={addressLoc}
                            onChange={(e) =>
                                _handleSetAddressLoc(e.target.value)
                            }
                            className={joinClassNameHelper(
                                'form-control',
                                classNameInput,
                            )}
                            id={idInput}
                            placeholder={placeholder}
                            readOnly={readOnly}
                            required={required}
                            disabled={disabled}
                            {...other}
                        />
                    </div>
                </StandaloneSearchBox>
            )}
        </>
    )
}

export default SearchPlaces
