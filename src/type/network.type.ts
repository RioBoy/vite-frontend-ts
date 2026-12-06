export type NetworkLatLng<T extends string | number = number> = {
    latitude: T
    longitude: T
}

// Main Type -> Network Setting
export type SearchNetworkSettingResponse = Partial<{
    created_at: string
    deleted_at: string
    egress_limiter: number
    id: number
    ingress_limiter: number
    is_cgn: number
    is_dia: number
    is_discontinued: number
    is_intracity: number
    is_layer_3: number
    is_public_dhcp: number
    is_public_ip: number
    is_screened: number
    name: string
    slug: string
    updated_at: string
}>

// Main Type -> Network Area
export type SearchNetworkAreaResponse = Partial<{
    id: number | string
    name: string
    regency: string
}>

// Main Type -> Check Coverage
export type FDBCoverageCheckDetail = NetworkLatLng & {
    availablePorts: number
    idlePorts: number
    name: string
    reservedPorts: number
    slug: string
    usage?: string[]
}

export type PolesCoverageCheckDetail = NetworkLatLng & {
    name: string
}

export type CoverageCheckDetailResponse = NetworkLatLng<string> & {
    area: {
        id: number | string
        name: string
    }
    boundaries: number[][]
    closestFDB: string
    closestPole: string
    distanceToClosestFDB: number
    distanceToClosestPole: number
    fdbs: FDBCoverageCheckDetail[]
    isCovered: boolean
    pendingfdbs: []
    poles: PolesCoverageCheckDetail[]
}

// Main Type -> Check ONU
type ONUPortState = {
    bandwidthProfile: string
    egressSpeedLimit: string
    ingressSpeedLimit: string
    isPortAdminDown: boolean
    isPortDown: boolean
    portNumber: number
    profile: string
}

export type ONUCheckResponse = Partial<{
    deliveryMethod: string
    description: string
    distanceToOlt: string
    equipmentId: string
    firmwareVersion: string
    inactiveReason: string
    isDown: boolean
    isGigabitSupported: boolean
    isReplacementRequired: boolean
    lastDeregReason: string
    lastDeregTime: string
    macAddressLimit: string
    macAddressTable: []
    message: string
    moduleId: string
    oltReceivePower: string
    oltReceivePowerStatus: string
    onuPortStates: ONUPortState[]
    onuStatus: string
    ponModuleVoltage: string
    receivePower: string
    receivePowerStatus: string
    registeredUid: string
    sendPower: string
    status: string
    temperature: string
    vendorId: string
}>

// Main Type -> Status Network UID
export type StatusNetworkUIDResponse = {
    estimatedTimeToRecovery: number
    isAgentRequired: boolean
    message: string
    notes: string
    priority: string
    state: string
    status: string
    uid: string
}

// Main Type -> Billing Bypass
export type BillingBypassDetailResponse = {
    age_in_hours: string
    created_at: string
    initiator: string
    message: string
    notes: string
    service_location_id: string
    status: string
    uid: string
}

export type BillingBypassCreateRequest = {
    uid: string
    initiator: string
    notes: string
    age_in_hours: string
}
