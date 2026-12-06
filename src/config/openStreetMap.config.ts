// URL tile dan geocoder diambil dari env (OSM_TILE_URL, BASE_API_OSM_GEOCODER)

// Tile
export const OSM_TILE_ATTRIBUTION: string =
    '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'

// Geocoding (Nominatim publik: maks 1 request/detik, tanpa autocomplete)
export const OSM_GEOCODER_LANGUAGE: string = 'id,en'
export const OSM_GEOCODER_SEARCH_LIMIT: number = 5
export const OSM_GEOCODER_MIN_INTERVAL: number = 1000

// Map
export const OSM_DEFAULT_ZOOM: number = 15
export const OSM_DEFAULT_LAT: number = -8.6585548
export const OSM_DEFAULT_LNG: number = 115.1711182
