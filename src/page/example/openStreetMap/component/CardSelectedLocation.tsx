import { FC } from 'react'
import Card from '@/component/card/Card'
import { BtnInfo, BtnPrimary } from '@/component/general/Button'
import { TblPointData } from '@/component/general/TablePartial'
import { CardSelectedLocationProps } from '../type/exampleOpenStreetMap.type'

const CardSelectedLocation: FC<CardSelectedLocationProps> = ({
    location,
    className = '',
    actions = {
        openMap: () => {},
        clear: () => {},
    },
}) => {
    const isHaveCoordinate = !!location.lat && !!location.lng

    return (
        <Card title="Selected Location" className={className}>
            <TblPointData
                title="Latitude"
                value={isHaveCoordinate ? String(location.lat) : '-'}
            />
            <TblPointData
                title="Longitude"
                value={isHaveCoordinate ? String(location.lng) : '-'}
            />
            <TblPointData title="Address" value={location.address || '-'} />

            <div className="d-flex flex-wrap gap-2 mt-3">
                <BtnPrimary
                    className="btn-sm mt-0"
                    isOutline
                    isDisabled={!isHaveCoordinate}
                    handle={actions.openMap}>
                    Open in OpenStreetMap
                </BtnPrimary>

                <BtnInfo
                    className="btn-sm mt-0"
                    isOutline
                    handle={actions.clear}>
                    Clear
                </BtnInfo>
            </div>
        </Card>
    )
}

export default CardSelectedLocation
