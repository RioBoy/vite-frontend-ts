import { FC, useState } from 'react'
import { cloneDeep, isEmpty } from 'lodash'
import Card from '@/component/card/Card'
import FormInput from '@/component/form/FormInput'
import { BtnPrimary } from '@/component/general/Button'
import FormWrap from '@/component/wrapping/Form.wrap'
import { WrapFormContext } from '@/context/Form.context'
import useNestedFormHook from '@/hook/base/useNestedForm.hook'
import { searchPlaceOSM } from '@/service/api/openStreetMap/openStreetMap.api'
import { NominatimPlaceResponse } from '@/type/openStreetMap.type'
import { openStreetMapSearchParam } from '../param/exampleOpenStreetMap.param'
import {
    CardSearchAddressProps,
    OpenStreetMapSearchType,
} from '../type/exampleOpenStreetMap.type'

const _searchPlaces = async (
    query: string,
): Promise<NominatimPlaceResponse[]> => {
    const res = await searchPlaceOSM(query)

    return res.data || []
}

const CardSearchAddress: FC<CardSearchAddressProps> = ({
    className = '',
    actions,
}) => {
    const [formRequest, setFormRequest] = useState<OpenStreetMapSearchType>(
        cloneDeep(openStreetMapSearchParam),
    )
    const [results, setResults] = useState<NominatimPlaceResponse[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isSearched, setIsSearched] = useState<boolean>(false)

    const nestedForm = useNestedFormHook(formRequest, setFormRequest)

    const _handleSubmit = async () => {
        if (isEmpty(formRequest.query.trim())) return

        setIsLoading(true)

        try {
            setResults(await _searchPlaces(formRequest.query.trim()))
        } catch (error) {
            console.error('Search place failed:', error)
            setResults([])
        }

        setIsLoading(false)
        setIsSearched(true)
    }

    const _handleSelect = (place: NominatimPlaceResponse) => {
        actions.select(
            parseFloat(place.lat),
            parseFloat(place.lon),
            place.display_name,
        )
        setResults([])
        setIsSearched(false)
    }

    return (
        <Card title="Search Address" className={className}>
            <FormWrap actions={{ handleSubmit: _handleSubmit }}>
                <WrapFormContext
                    formRequest={formRequest}
                    actions={{ change: nestedForm._handleChange }}>
                    <FormInput
                        name="query"
                        label="Address"
                        placeholder="e.g. Jalan Sunset Road, Kuta"
                        className="mb-2"
                    />

                    <BtnPrimary
                        type="submit"
                        className="btn-sm mt-0"
                        isLoading={isLoading}>
                        Search
                    </BtnPrimary>
                </WrapFormContext>
            </FormWrap>

            {!isEmpty(results) ? (
                <div className="list-group mt-3">
                    {results.map((vm) => (
                        <button
                            key={vm.place_id}
                            type="button"
                            className="list-group-item list-group-item-action fs-12"
                            onClick={() => _handleSelect(vm)}>
                            {vm.display_name}
                        </button>
                    ))}
                </div>
            ) : isSearched && !isLoading ? (
                <p className="fs-12 text-neutral-300 mt-3 mb-0">
                    Place not found
                </p>
            ) : null}

            <p className="fs-12 text-neutral-300 mt-3 mb-0">
                Memakai service <code>searchPlaceOSM</code> (Nominatim). Hasil
                dicari setelah tombol Search ditekan, bukan saat mengetik.
            </p>
        </Card>
    )
}

export default CardSearchAddress
