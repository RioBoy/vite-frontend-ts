import { StyleProvider } from '@ant-design/cssinjs'
import '@/asset/theme/theme-config.scss'
import loadBootstrapHelper from '@/helper/base/loadBootstrap.helper'
import App from '@/App'
import ConfirmAuthExpired from '@/common/misc/ConfirmAuthExpired'

// Entry Module Federation (`./App` di vite.config.ts). Host merender komponen
// ini di dalam router-nya pada path `/<service>/*`; route di App relatif
// terhadap path tersebut.
loadBootstrapHelper()

const ShareApp = () => {
    return (
        // Style antd masuk `@layer antd` (di bawah `custom`), lihat
        // asset/theme/base/_layer.scss.
        <StyleProvider layer>
            <App />
            <ConfirmAuthExpired />
        </StyleProvider>
    )
}

export default ShareApp
