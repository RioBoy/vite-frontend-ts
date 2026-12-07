import PageTitle from '@/component/general/PageTitle'
import ColorPaletteThemePreview from './component/ColorPalette.themePreview'
import ComponentSampleThemePreview from './component/ComponentSample.themePreview'
import GxComponentThemePreview from './component/GxComponent.themePreview'
import HelperSampleThemePreview from './component/HelperSample.themePreview'
import VendorSampleThemePreview from './component/VendorSample.themePreview'

// Pengecekan visual GX Core Theme di Bootstrap 6. Lihat docs/theme-bootstrap6.md.
const ExampleThemePreviewPage = () => (
    <>
        <PageTitle
            title="Theme Preview"
            second="Token dan komponen GX Core Theme di atas Bootstrap 6. Coba juga mode gelap dari navbar."
        />
        <HelperSampleThemePreview />
        <ColorPaletteThemePreview />
        <ComponentSampleThemePreview />
        <GxComponentThemePreview />
        <VendorSampleThemePreview />
    </>
)

export default ExampleThemePreviewPage
