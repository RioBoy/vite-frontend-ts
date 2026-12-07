import { StyleProvider } from '@ant-design/cssinjs'
// antd v5 di React 19 (render popup/notification). Hapus setelah naik ke antd 6.
import '@ant-design/v5-patch-for-react-19'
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
