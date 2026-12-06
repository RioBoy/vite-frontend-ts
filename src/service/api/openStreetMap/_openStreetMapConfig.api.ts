import { get } from '@/helper/base/api.helper'
import { OSM_GEOCODER_MIN_INTERVAL } from '@/config/openStreetMap.config'
import type { AxiosResponse } from 'axios'

// Jeda antar-request ke geocoder publik (maks 1 request/detik)
let lastRequestAt: number = 0

const _waitRequestInterval = async () => {
    const waitTime = lastRequestAt + OSM_GEOCODER_MIN_INTERVAL - Date.now()

    if (waitTime > 0) {
        await new Promise((resolve) => setTimeout(resolve, waitTime))
    }

    lastRequestAt = Date.now()
}

// Tanpa _configHeadBody: token aplikasi tidak boleh dikirim ke layanan pihak ketiga
export const _shapeMethodGetOSM = async <T>(
    url: string = '',
    params: Record<string, string | number> = {},
): Promise<AxiosResponse<T>> => {
    await _waitRequestInterval()

    return get(url, { params })
}
