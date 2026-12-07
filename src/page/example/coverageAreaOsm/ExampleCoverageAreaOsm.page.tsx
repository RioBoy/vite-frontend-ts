import { useRef, useState } from 'react'
import { cloneDeep } from 'lodash'
import CoverageMapLayerLogic from '@/common/misc/CoverageMapLayer.logic'
import OpenStreetMapLogic from '@/common/misc/OpenStreetMap.logic'
import Card from '@/component/card/Card'
import PageTitle from '@/component/general/PageTitle'
import { isSuccess } from '@/helper/base/condition.helper'
import { checkCoverageDetail } from '@/service/api/network/network.api'
import CardCoverageDetail from './component/CardCoverageDetail'
import {
    coverageAreaDetailParam,
    coverageAreaLocationParam,
} from './param/coverageAreaOsm.param'
import {
    CoverageAreaDetailType,
    CoverageAreaLocationType,
} from './type/coverageAreaOsm.type'

const ExampleCoverageAreaOsmPage = () => {
    const [location, setLocation] = useState<CoverageAreaLocationType>(
        cloneDeep(coverageAreaLocationParam),
    )
    const [detail, setDetail] = useState<CoverageAreaDetailType>(
        cloneDeep(coverageAreaDetailParam),
    )
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isClearMarker, setIsClearMarker] = useState<boolean>(false)

    // Hanya respons dari request terakhir yang dipakai
    const requestIdRef = useRef<number>(0)

    const _handleCheckCoverage = (lat: number, lng: number) => {
        const requestId = ++requestIdRef.current

        setIsLoading(true)

        checkCoverageDetail({ latitude: lat, longitude: lng })
            .then((resData) => {
                if (requestId !== requestIdRef.current) return

                setIsLoading(false)

                if (isSuccess(resData)) {
                    setDetail(resData.result)
                }
            })
            .catch(() => {
                if (requestId === requestIdRef.current) {
                    setIsLoading(false)
                }
            })
    }

    const _handleInputLocation = (
        lat: number,
        lng: number,
        address: string = '',
    ) => {
        setLocation({ lat, lng, address })
        setIsClearMarker(false)

        if (lat && lng) {
            _handleCheckCoverage(lat, lng)
        } else {
            requestIdRef.current++
            setIsLoading(false)
            setDetail(cloneDeep(coverageAreaDetailParam))
        }
    }

    const _handleReset = () => {
        requestIdRef.current++
        setIsLoading(false)
        setLocation(cloneDeep(coverageAreaLocationParam))
        setDetail(cloneDeep(coverageAreaDetailParam))
        setIsClearMarker(true)
    }

    return (
        <>
            <div className="mb-3">
                <PageTitle
                    title="Coverage Area (OpenStreetMap)"
                    second="Cari alamat, klik peta, atau isi koordinat target untuk mengecek coverage"
                />
            </div>

            <div className="row">
                <div className="lg:col-4 mb-3 lg:mb-0">
                    <CardCoverageDetail
                        detail={detail}
                        address={location.address}
                        isLoading={isLoading}
                        actions={{ reset: _handleReset }}
                    />
                </div>

                <div className="lg:col-8">
                    <Card title="Map">
                        <OpenStreetMapLogic
                            lat={location.lat}
                            lng={location.lng}
                            isClearMarker={isClearMarker}
                            inputLocation={_handleInputLocation}>
                            <CoverageMapLayerLogic
                                fdbs={detail.fdbs || []}
                                poles={detail.poles || []}
                                boundaries={detail.boundaries || []}
                            />
                        </OpenStreetMapLogic>
                    </Card>
                </div>
            </div>
        </>
    )
}

export default ExampleCoverageAreaOsmPage
