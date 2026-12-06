// Mode
export const MODE_BUILD = import.meta.env.VITE_BUILD
export const MODE_ENV = import.meta.env.MODE

export const LOCAL_DEV_MODE = import.meta.env.DEV

export const BUILD_DEVELOPMENT: string = 'development'
export const BUILD_STAGING: string = 'staging'
export const BUILD_PRODUCTION: string = 'production'

// Service
export const ROUTE_APP = import.meta.env.VITE_ROUTE_APP
export const STYLE_THEME_MODE = import.meta.env.VITE_STYLE_THEME_MODE

// API
export const BASE_API = import.meta.env.VITE_BASE_API
export const BASE_API_AUTH = import.meta.env.VITE_BASE_API_AUTH
export const BASE_API_BUSINESS = import.meta.env.VITE_BASE_API_BUSINESS
export const BASE_API_CUSTOMER = import.meta.env.VITE_BASE_API_CUSTOMER
export const BASE_API_ENTERPRISE = import.meta.env.VITE_BASE_API_ENTERPRISE
export const BASE_API_HR_MANAGEMENT = import.meta.env
    .VITE_BASE_API_HR_MANAGEMENT
export const BASE_API_INVENTORY = import.meta.env.VITE_BASE_API_INVENTORY
export const BASE_API_NETWORK = import.meta.env.VITE_BASE_API_NETWORK
export const BASE_API_SALES_MANAGEMENT = import.meta.env
    .VITE_BASE_API_SALES_MANAGEMENT
export const BASE_API_STORAGE = import.meta.env.VITE_BASE_API_STORAGE
export const BASE_API_STORAGE_LINK = import.meta.env.VITE_BASE_API_STORAGE_LINK
export const BASE_API_WEB_STORAGE = import.meta.env.VITE_BASE_API_WEB_STORAGE
export const BASE_API_OSM_GEOCODER = import.meta.env.VITE_BASE_API_OSM_GEOCODER

// Link Redirect (hanya untuk page/example; hapus bersama folder contoh, variabel tidak didaftarkan di .env*)
export const LINK_REDIRECT_CUSTOMER = import.meta.env
    .VITE_LINK_REDIRECT_CUSTOMER

// Map Tile
export const OSM_TILE_URL = import.meta.env.VITE_OSM_TILE_URL

// API Key
export const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY

// Network Token
export const NETWORK_API_TOKEN = import.meta.env.VITE_NETWORK_API_TOKEN
