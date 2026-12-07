import { FC } from 'react'
import HorizontalLoopDataLogic from '@/common/list/HorizontalLoopData.logic'
import Card from '@/component/card/Card'
import { BtnInfo } from '@/component/general/Button'
import { Loading, TextRequired } from '@/component/general/TextDefault'
import { objectListDetail } from '@/config/objectList.config'
import { CardCoverageDetailProps } from '../type/coverageAreaOsm.type'

const CardCoverageDetail: FC<CardCoverageDetailProps> = ({
    detail,
    address = '',
    isLoading = false,
    className = '',
    actions = {
        reset: () => {},
    },
}) => {
    return (
        <Card title="Detail Location" className={className}>
            {isLoading ? (
                <Loading />
            ) : (
                <HorizontalLoopDataLogic
                    isLastMarginBottom
                    config={{
                        titleColumn: 'md:col-5',
                        contentColumn: 'md:col-7',
                    }}
                    list={[
                        objectListDetail(
                            <TextRequired
                                title="Covered Status"
                                className="mb-0"
                            />,
                            detail.latitude ? (
                                <span className="fw-600">
                                    {detail.isCovered
                                        ? 'Location covered'
                                        : 'Location not Covered'}
                                </span>
                            ) : (
                                '-'
                            ),
                        ),
                        objectListDetail('Address', address || '-'),
                        objectListDetail('Area', detail.area?.name || '-'),
                        objectListDetail(
                            'Coordinate',
                            detail.latitude
                                ? `${detail.latitude}, ${detail.longitude}`
                                : '-',
                        ),
                        objectListDetail(
                            'Closest FDB',
                            detail.closestFDB || '-',
                        ),
                        objectListDetail(
                            'Distance To Closest FDB',
                            detail.distanceToClosestFDB
                                ? `${detail.distanceToClosestFDB} m`
                                : '-',
                        ),
                        objectListDetail(
                            'Total FDBs',
                            String(detail.fdbs?.length || 0),
                        ),
                        objectListDetail(
                            'Closest Pole',
                            detail.closestPole || '-',
                        ),
                        objectListDetail(
                            'Distance To Closest Pole',
                            detail.distanceToClosestPole
                                ? `${detail.distanceToClosestPole} m`
                                : '-',
                        ),
                        objectListDetail(
                            'Total Poles',
                            String(detail.poles?.length || 0),
                        ),
                    ]}
                />
            )}

            <BtnInfo className="btn-sm mt-3" isOutline handle={actions.reset}>
                Reset
            </BtnInfo>
        </Card>
    )
}

export default CardCoverageDetail
