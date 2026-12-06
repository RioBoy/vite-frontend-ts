import { CoverageCheckDetailResponse } from '@/type/network.type'

export type CoverageAreaLocationType = {
    lat: number
    lng: number
    address: string
}

export type CoverageAreaDetailType = Partial<CoverageCheckDetailResponse>

export type CardCoverageDetailProps = {
    detail: CoverageAreaDetailType
    address?: string
    isLoading?: boolean
    className?: string
    actions?: {
        reset: () => void
    }
}
