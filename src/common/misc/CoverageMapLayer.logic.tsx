import { FC } from 'react'
import { isEmpty, isUndefined } from 'lodash'
import L from 'leaflet'
import { Circle, Marker, Popup } from 'react-leaflet'
import IconFDBGreen from '@/asset/image/icon/pin-green.png'
import IconFDBRed from '@/asset/image/icon/pin-red.png'
import IconFDBYellow from '@/asset/image/icon/pin-yellow.png'
import IconPole from '@/asset/image/icon/pole-v2.png'
import {
    COVERAGE_BOUNDARY_COLOR,
    COVERAGE_BOUNDARY_RADIUS,
    COVERAGE_FDB_ICON_SIZE,
    COVERAGE_POLE_ICON_SIZE,
    IS_FDB_FULL,
    IS_FDB_LIMITED,
} from '@/config/coverage.config'
import { openOSMLocationBlank } from '@/helper/openMapLocation'
import { FDBCoverageCheckDetail } from '@/type/network.type'
import {
    CoverageMapLayerLogicProps,
    CoverageMarkerPopupProps,
} from './type/misc.type'

// Anchor di ujung bawah pin / tiang, supaya titik koordinat tepat di dasar ikon
const _configIcon = (iconUrl: string, size: [number, number]) =>
    L.icon({
        iconUrl,
        iconSize: size,
        iconAnchor: [size[0] / 2, size[1]],
        popupAnchor: [0, -size[1]],
    })

const fdbIcon = {
    red: _configIcon(IconFDBRed, COVERAGE_FDB_ICON_SIZE),
    yellow: _configIcon(IconFDBYellow, COVERAGE_FDB_ICON_SIZE),
    green: _configIcon(IconFDBGreen, COVERAGE_FDB_ICON_SIZE),
}

const poleIcon = _configIcon(IconPole, COVERAGE_POLE_ICON_SIZE)

const _configFDBIcon = (availablePorts: number = 0) =>
    IS_FDB_FULL(availablePorts)
        ? fdbIcon.red
        : IS_FDB_LIMITED(availablePorts)
        ? fdbIcon.yellow
        : fdbIcon.green

const CoverageMarkerPopup: FC<CoverageMarkerPopupProps> = ({ data }) => {
    const fdb = data as FDBCoverageCheckDetail
    const isFDB = !isUndefined(fdb.idlePorts)

    return (
        <>
            <h5 className="fs-16 fw-600 text-primary mb-2">
                {data.name || 'Detail Pole - FDB'}
            </h5>

            {isFDB ? (
                <>
                    <p className="fs-14 text-neutral-300 my-1">
                        Idle Ports:{' '}
                        <span className="fw-500 text-neutral-100">
                            {fdb.idlePorts || 0}
                        </span>
                    </p>

                    <p className="fs-14 text-neutral-300 my-1">
                        Reserved Ports:{' '}
                        <span className="fw-500 text-neutral-100">
                            {fdb.reservedPorts || 0}
                        </span>
                    </p>

                    <p className="fs-14 text-neutral-300 my-1">
                        Available Ports:{' '}
                        <span className="fw-500 text-neutral-100">
                            {fdb.availablePorts || 0}
                        </span>
                    </p>

                    <div className="fs-14 text-neutral-300 mb-1">
                        PON Usage:{' '}
                        {!isEmpty(fdb.usage) ? (
                            <ul className="max-h-150 overflow-y-scroll ps-3 mt-1 mb-0">
                                {fdb.usage.map((vm, index) => (
                                    <li
                                        key={index}
                                        className="fs-12 fw-500 text-neutral-100 mb-1">
                                        {vm}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <span className="fw-500 text-neutral-100">0</span>
                        )}
                    </div>
                </>
            ) : null}

            <p className="fs-14 text-neutral-300 my-1">
                Coordinate:{' '}
                <button
                    type="button"
                    className="btn btn-link d-block p-0 fs-14 fw-500 text-underline"
                    onClick={() =>
                        openOSMLocationBlank(data.latitude, data.longitude)
                    }>
                    {data.latitude + ', ' + data.longitude}
                </button>
            </p>
        </>
    )
}

// Dirender sebagai children dari OpenStreetMapLogic (di dalam MapContainer)
const CoverageMapLayerLogic: FC<CoverageMapLayerLogicProps> = ({
    fdbs = [],
    poles = [],
    boundaries = [],

    isShowFDBs = true,
    isShowPoles = true,
    isShowBoundaries = true,
}) => {
    return (
        <>
            {/* Boundaries */}
            {isShowBoundaries
                ? boundaries.map((vm, index) => (
                      <Circle
                          key={'boundary-' + index}
                          center={[vm[0], vm[1]]}
                          radius={COVERAGE_BOUNDARY_RADIUS}
                          pathOptions={{
                              color: COVERAGE_BOUNDARY_COLOR,
                              fillColor: COVERAGE_BOUNDARY_COLOR,
                              fillOpacity: 1,
                          }}
                      />
                  ))
                : null}

            {/* Poles */}
            {isShowPoles
                ? poles.map((vm, index) => (
                      <Marker
                          key={'pole-' + index}
                          position={[vm.latitude, vm.longitude]}
                          icon={poleIcon}>
                          <Popup>
                              <CoverageMarkerPopup data={vm} />
                          </Popup>
                      </Marker>
                  ))
                : null}

            {/* FDBs */}
            {isShowFDBs
                ? fdbs.map((vm, index) => (
                      <Marker
                          key={'fdb-' + index}
                          position={[vm.latitude, vm.longitude]}
                          icon={_configFDBIcon(vm.availablePorts)}>
                          <Popup>
                              <CoverageMarkerPopup data={vm} />
                          </Popup>
                      </Marker>
                  ))
                : null}
        </>
    )
}

export default CoverageMapLayerLogic
