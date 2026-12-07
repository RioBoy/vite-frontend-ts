import {
    objectPathMenu,
    pathBasenameRoute,
} from '@/config/base/objectPath.config'

const examplePath = {
    main: pathBasenameRoute('example'),
    test: { ...objectPathMenu('example/test') },
    nestable: { ...objectPathMenu('example/nestable') },
    googleMaps: { ...objectPathMenu('example/google-maps') },
    openStreetMap: { ...objectPathMenu('example/open-street-map') },
    coverageAreaOsm: { ...objectPathMenu('example/coverage-area-osm') },
    themePreview: { ...objectPathMenu('example/theme-preview') },
}

export default examplePath
