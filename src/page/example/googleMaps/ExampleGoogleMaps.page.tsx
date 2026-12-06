import { ChangeEvent, useState } from 'react'
import { cloneDeep } from 'lodash'
import Card from '@/component/card/Card'
import FormCheckbox from '@/component/form/FormCheckbox'
import PageTitle from '@/component/general/PageTitle'
import SearchPlaces from '@/common/dataForm/SearchPlaces'
import GoogleMapLogic from '@/common/misc/GoogleMap.logic'
import { WrapFormContext } from '@/context/Form.context'
import { eventChange } from '@/helper/base/actionEvent.helper'
import { openMapLocationBlank } from '@/helper/openMapLocation'
import useNestedFormHook from '@/hook/base/useNestedForm.hook'
import CardSelectedLocation from './component/CardSelectedLocation'
import {
    googleMapsLocationParam,
    googleMapsOptionParam,
    googleMapsSearchParam,
} from './param/googleMaps.param'
import {
    GoogleMapsLocationType,
    GoogleMapsOptionType,
    GoogleMapsSearchType,
} from './type/googleMaps.type'

const optionList: { name: keyof GoogleMapsOptionType; label: string }[] = [
    { name: 'withSearchPlace', label: 'Search Place (withSearchPlace)' },
    { name: 'withTargetMarker', label: 'Target Marker (withTargetMarker)' },
    {
        name: 'isDisableClickMap',
        label: 'Disable Click Map (isDisableClickMap)',
    },
]

const ExampleGoogleMapsPage = () => {
    const [location, setLocation] = useState<GoogleMapsLocationType>(
        cloneDeep(googleMapsLocationParam),
    )
    const [option, setOption] = useState<GoogleMapsOptionType>(
        cloneDeep(googleMapsOptionParam),
    )
    const [searchForm, setSearchForm] = useState<GoogleMapsSearchType>(
        cloneDeep(googleMapsSearchParam),
    )
    const [isClearMarker, setIsClearMarker] = useState<boolean>(false)

    const nestedForm = useNestedFormHook(searchForm, setSearchForm)

    const _handleInputLocation = (
        lat: number,
        lng: number,
        address: string = '',
    ) => {
        setLocation({ lat, lng, address })
        setIsClearMarker(false)
    }

    const _handleClear = () => {
        setLocation(cloneDeep(googleMapsLocationParam))
        setSearchForm(cloneDeep(googleMapsSearchParam))
        setIsClearMarker(true)
    }

    const _handleOpenMap = () => {
        openMapLocationBlank(location.lat, location.lng)
    }

    const _handleChangeOption = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, isChecked } = eventChange(event, true)

        setOption((prevState) => ({
            ...prevState,
            [name]: isChecked,
        }))
    }

    return (
        <>
            <div className="mb-3">
                <PageTitle
                    title="Google Maps"
                    second="Contoh pemakaian GoogleMapLogic dan SearchPlaces"
                />
            </div>

            <div className="row">
                <div className="lg:col-8 mb-3 lg:mb-0">
                    <Card title="Map">
                        <GoogleMapLogic
                            lat={location.lat}
                            lng={location.lng}
                            isClearMarker={isClearMarker}
                            withSearchPlace={option.withSearchPlace}
                            withTargetMarker={option.withTargetMarker}
                            isDisableClickMap={option.isDisableClickMap}
                            inputLocation={_handleInputLocation}
                        />
                    </Card>
                </div>

                <div className="lg:col-4">
                    <CardSelectedLocation
                        location={location}
                        actions={{
                            openMap: _handleOpenMap,
                            clear: _handleClear,
                        }}
                    />

                    <Card title="Map Options" className="mt-3">
                        {optionList.map((vm) => (
                            <FormCheckbox
                                key={vm.name}
                                id={'google-maps-' + vm.name}
                                name={vm.name}
                                label={vm.label}
                                className="mb-2"
                                defaultChecked={option[vm.name]}
                                change={_handleChangeOption}
                            />
                        ))}
                    </Card>

                    <Card title="Search Places" className="mt-3">
                        <WrapFormContext
                            formRequest={searchForm}
                            actions={{ change: nestedForm._handleChange }}>
                            <SearchPlaces
                                name="address"
                                label="Address"
                                isUseHook
                                withGetAddress
                                actions={{
                                    getCoordinate: (lat, lng, res) =>
                                        _handleInputLocation(
                                            lat,
                                            lng,
                                            res?.formatted_address || '',
                                        ),
                                }}
                            />
                        </WrapFormContext>

                        <p className="fs-12 text-neutral-300 mb-0">
                            Pilih alamat dari daftar saran untuk memindahkan
                            marker di peta.
                        </p>
                    </Card>
                </div>
            </div>
        </>
    )
}

export default ExampleGoogleMapsPage
