import type * as Bootstrap from 'bootstrap'

type BootstrapModule = typeof Bootstrap

let bootstrapModule: Promise<BootstrapModule> | null = null

// Bootstrap 6 dimuat sekali (lazy). Import pertama juga memasang data API
// (`data-bs-toggle="dialog|drawer|menu"`, `data-bs-dismiss`), jadi helper ini
// dipanggil saat aplikasi mulai (main.tsx).
const loadBootstrapHelper = (): Promise<BootstrapModule> => {
    if (!bootstrapModule) {
        bootstrapModule = import('bootstrap')
    }

    return bootstrapModule
}

export default loadBootstrapHelper
