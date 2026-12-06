import { ChangeEvent, useState } from 'react'
import { cloneDeep } from 'lodash'
import Card from '@/component/card/Card'
import FormCheckbox from '@/component/form/FormCheckbox'
import PageTitle from '@/component/general/PageTitle'
import OpenStreetMapLogic from '@/common/misc/OpenStreetMap.logic'
import { eventChange } from '@/helper/base/actionEvent.helper'
import CardSearchAddress from './component/CardSearchAddress'
import CardSelectedLocation from './component/CardSelectedLocation'
import {
    openStreetMapLocationParam,
    openStreetMapOptionParam,
} from './param/exampleOpenStreetMap.param'
import {
    OpenStreetMapLocationType,
    OpenStreetMapOptionType,
} from './type/exampleOpenStreetMap.type'

const osmViewURL: string = 'https://www.openstreetmap.org/'

const optionList: { name: keyof OpenStreetMapOptionType; label: string }[] = [
    { name: 'withSearchPlace', label: 'Search Place (withSearchPlace)' },
    { name: 'withTargetMarker', label: 'Target Marker (withTargetMarker)' },
    {
        name: 'isDisableClickMap',
        label: 'Disable Click Map (isDisableClickMap)',
    },
]

const ExampleOpenStreetMapPage = () => {
    const [location, setLocation] = useState<OpenStreetMapLocationType>(
        cloneDeep(openStreetMapLocationParam),
    )
    const [option, setOption] = useState<OpenStreetMapOptionType>(
        cloneDeep(openStreetMapOptionParam),
    )
    const [isClearMarker, setIsClearMarker] = useState<boolean>(false)

    const _handleInputLocation = (
        lat: number,
        lng: number,
        address: string = '',
    ) => {
        setLocation({ lat, lng, address })
        setIsClearMarker(false)
    }

    const _handleClear = () => {
        setLocation(cloneDeep(openStreetMapLocationParam))
        setIsClearMarker(true)
    }

    const _handleOpenMap = () => {
        window.open(
            `${osmViewURL}?mlat=${location.lat}&mlon=${location.lng}#map=17/${location.lat}/${location.lng}`,
            '_blank',
        )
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
                    title="OpenStreetMap"
                    second="Contoh pemakaian OpenStreetMapLogic (Leaflet + Nominatim)"
                />
            </div>

            <div className="row">
                <div className="col-lg-8 mb-3 mb-lg-0">
                    <Card title="Map">
                        <OpenStreetMapLogic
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

                <div className="col-lg-4">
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
                                id={'open-street-map-' + vm.name}
                                name={vm.name}
                                label={vm.label}
                                className="mb-2"
                                defaultChecked={option[vm.name]}
                                change={_handleChangeOption}
                            />
                        ))}
                    </Card>

                    <CardSearchAddress
                        className="mt-3"
                        actions={{ select: _handleInputLocation }}
                    />
                </div>
            </div>
        </>
    )
}

export default ExampleOpenStreetMapPage
