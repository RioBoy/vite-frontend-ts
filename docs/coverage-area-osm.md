# Coverage Area: Migrasi Google Maps ke OpenStreetMap

Panduan mengganti fitur **Coverage Area** (modal cek coverage di base app `gxone-fe-home-base`) dari Google Maps ke OpenStreetMap (Leaflet). Implementasi acuan sudah ada di boilerplate dan bisa dicoba di menu **Example → Coverage Area (OSM)** (`<ROUTE_APP>/example/coverage-area-osm`).

Untuk pemilihan penyedia tile/geocoding dan pemakaian komersial, lihat [open-street-map.md](open-street-map.md).

## 1. Implementasi Saat Ini (Base App, Google Maps)

| Bagian | File di base app                                                                                                                                                               |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Modal  | `src/common/misc/ModalWithActionCheckCoverage.tsx`, dipasang selalu (tersembunyi) di `src/context/GlobalPrivate.context.tsx` dan dibuka dari Navbar (`MDGeneralCheckCoverage`) |
| Peta   | `src/common/misc/GoogleMap.logic.tsx` (630 baris, versi khusus base app)                                                                                                       |
| API    | `checkCoverageDetail(formRequest)` → `POST {VITE_BASE_API_NETWORK}/coverage/checkDetail`                                                                                       |
| Tipe   | `CoverageCheckDetailResponse` di `src/type/network.type.ts`                                                                                                                    |
| Ikon   | `src/asset/image/icon/pin-red.png`, `pin-yellow.png`, `pin-green.png`, `pole-v2.png`                                                                                           |

Alur di base app:

1. Pengguna memilih alamat dari kotak pencarian Google (`StandaloneSearchBox`).
2. `submitLatAndLng({ latitude, longitude })` (karena `isSubmitAfterSelectLoc`) → `checkCoverageDetail`.
3. Hasil ditampilkan di panel kiri dan di peta: FDB (`isShowFDBs`), tiang (`isShowPoles`), dan titik batas (`isShowBoundaries`).
4. Klik marker → `InfoWindow` berisi nama, port, PON usage, dan link koordinat.
5. Modal ditutup → `isClearMarker` mengosongkan peta.

## 2. Pemetaan Google Maps → OpenStreetMap

| Google Maps (base app)                                                         | OpenStreetMap (boilerplate)                                                                  | Catatan                                                                                                                       |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `GoogleMap.logic.tsx`                                                          | `common/misc/OpenStreetMap.logic.tsx`                                                        | Props dasar sama (`lat`, `lng`, `inputLocation`, `isClearMarker`, `isDisableClickMap`, `withSearchPlace`, `withTargetMarker`) |
| `isShowFDBs`, `isShowPoles`, `isShowBoundaries`, `fdbs`, `poles`, `boundaries` | `common/misc/CoverageMapLayer.logic.tsx`, dipasang sebagai **children** `OpenStreetMapLogic` | Layer coverage dipisah dari komponen peta                                                                                     |
| `submitLatAndLng` + `isSubmitAfterSelectLoc`                                   | `inputLocation(lat, lng, address)`                                                           | `inputLocation` terpanggil dari pencarian, klik peta, dan koordinat target. Pemanggilan API dilakukan di parent               |
| `StandaloneSearchBox` (Google Places)                                          | Pencarian Nominatim (Enter)                                                                  | Autocomplete butuh penyedia lain, lihat [open-street-map.md](open-street-map.md)                                              |
| `Marker` + `icon.url` (pin & tiang)                                            | `Marker` + `L.icon`                                                                          | Lihat bagian 3c (anchor ikon)                                                                                                 |
| Warna FDB: `availablePorts < 1` merah, `< 3` kuning, lainnya hijau             | `IS_FDB_FULL`, `IS_FDB_LIMITED` di `config/coverage.config.ts`                               | Aturan sama                                                                                                                   |
| `Circle` radius 8 m, `#f90000`                                                 | `Circle` + `COVERAGE_BOUNDARY_RADIUS`, `COVERAGE_BOUNDARY_COLOR`                             | `boundaries` berisi pasangan `[lat, lng]`                                                                                     |
| `InfoWindow`                                                                   | `Popup` (react-leaflet)                                                                      | Isi sama: nama, idle/reserved/available ports, PON usage, koordinat                                                           |
| `openMapLocationBlank` (Google Maps)                                           | `openOSMLocationBlank` (`helper/openMapLocation.ts`)                                         | Link koordinat membuka openstreetmap.org                                                                                      |
| `fullscreenControl`                                                            | Tombol fullscreen custom (`withFullscreen`, default aktif)                                   | Fullscreen API browser                                                                                                        |
| `zoomControl`                                                                  | `ZoomControl` (kiri bawah)                                                                   | —                                                                                                                             |
| `streetViewControl`                                                            | —                                                                                            | **Tidak ada** di OSM                                                                                                          |
| `clickableIcons` (POI Google)                                                  | —                                                                                            | Tile OSM tidak punya POI yang bisa diklik                                                                                     |
| `useJsApiLoader` + `GOOGLE_MAP_API_KEY`                                        | `leaflet` + `react-leaflet`, tanpa API key (server publik)                                   | —                                                                                                                             |

## 3. Hal yang Perlu Diperhatikan

### a. `map.invalidateSize()` saat peta di dalam modal

Leaflet menghitung ukuran container saat peta pertama kali dibuat. Di base app, modal coverage **selalu terpasang tetapi tersembunyi** (`display: none`), sehingga peta dibuat dengan ukuran 0. Akibatnya setelah modal dibuka, tile hanya muncul sebagian (abu-abu) dan posisi pusat peta salah.

Solusi yang dipakai di `OpenStreetMapLogic`: komponen `OpenStreetMapAutoResize` memasang `ResizeObserver` pada container peta dan memanggil `map.invalidateSize()` setiap ukurannya berubah. Ini menangani modal yang baru tampil, tab yang berpindah, dan mode fullscreen.

Jika memakai komponen peta lain tanpa observer ini, panggil manual setelah modal tampil:

```tsx
const MapInvalidateOnModalShown: FC<{ modalId: string }> = ({ modalId }) => {
    const map = useMap()

    useEffect(() => {
        const modal = document.getElementById(modalId)
        const _handleShown = () => map.invalidateSize()

        modal?.addEventListener('shown.bs.dialog', _handleShown)

        return () => modal?.removeEventListener('shown.bs.dialog', _handleShown)
    }, [map, modalId])

    return null
}
```

Gunakan event `shown.bs.dialog` (setelah animasi selesai), **bukan** `show.bs.dialog`.

### b. Reset peta saat modal ditutup

-   Tetap gunakan `isClearMarker` yang di-set `true` saat event `hidden.bs.dialog`, lalu kembali `false` saat modal dibuka (`shown.bs.dialog`).
-   Kosongkan juga data coverage di parent (`setDetailLocation({})`).
-   Listener `shown.bs.dialog` / `hidden.bs.dialog` di `ModalWithActionCheckCoverage` saat ini tidak dilepas (tidak ada `removeEventListener` di cleanup `useEffect`). Tambahkan cleanup saat migrasi.

### c. Anchor ikon

-   Google Maps di base app memakai `anchor: Point(15, 15)` untuk pin (27×40) dan tiang (8×90), sehingga titik koordinat berada di sekitar bagian atas ikon.
-   Di boilerplate, anchor dibuat di **ujung bawah** ikon (`iconAnchor: [width / 2, height]`), supaya ujung pin dan dasar tiang tepat di titik koordinat. Posisi visual sedikit berbeda dari versi Google.
-   Ukuran ikon diatur di `COVERAGE_FDB_ICON_SIZE` dan `COVERAGE_POLE_ICON_SIZE`.

### d. Kapan API coverage dipanggil

-   Base app hanya memanggil API setelah alamat dipilih dari pencarian. Di `GoogleMap.logic` base app, pengecekan `isDisableClickMap` dikomentari, sehingga klik peta tetap memindahkan marker tetapi **tidak** memanggil API.
-   Di halaman contoh boilerplate, API dipanggil setiap `inputLocation` dengan koordinat valid (pencarian, klik peta, dan koordinat target).
-   Jika ingin perilaku sama seperti base app, set `isDisableClickMap` dan `withTargetMarker={false}` pada `OpenStreetMapLogic`.
-   `_shapeMethodPost` tidak membatalkan request sebelumnya. Halaman contoh memakai penanda request terakhir (`requestIdRef`) supaya respons lama yang datang terlambat diabaikan.

### e. Tipe data

Sesuaikan tipe di `src/type/network.type.ts` base app (sudah dilakukan di boilerplate):

```ts
export type FDBCoverageCheckDetail = NetworkLatLng & {
    availablePorts: number
    idlePorts: number
    name: string
    reservedPorts: number
    slug: string
    usage?: string[] // dipakai di info window (PON Usage), sebelumnya tidak ada di tipe
}

export type CoverageCheckDetailResponse = Partial<
    NetworkLatLng<string> & {
        // ...
        boundaries: number[][] // sebelumnya number[], isi sebenarnya pasangan [lat, lng]
    }
>
```

### f. Style dan z-index

-   Pane Leaflet memakai z-index 400–700 dan kontrolnya 800–1000. Tanpa penyesuaian, kotak pencarian dan kartu Target (`over-map-*`, z-index 99) tertutup peta. Boilerplate mengunci `.custom-open-street-map .leaflet-container { z-index: 0; }`.
-   Modal Bootstrap (z-index 1055) tetap di atas peta, jadi tidak ada masalah di dalam modal.
-   Base app tidak memakai `gx-core-theme`; style `.custom-google-maps` dan `.over-map-*` ada di `src/asset/theme/theme.scss` base app. Salin blok `// Open Street Map` dari `theme-config.scss` boilerplate ke file theme base app.
-   Import `leaflet/dist/leaflet.css` sudah ada di `OpenStreetMap.logic.tsx`.

### g. Ikon marker default Leaflet

Ikon marker bawaan Leaflet tidak muncul di Vite (path gambar rusak). Boilerplate mengimpor `marker-icon.png`, `marker-icon-2x.png`, dan `marker-shadow.png` dari `leaflet/dist/images` secara manual.

### h. Fullscreen di dalam modal

Tombol fullscreen memakai `requestFullscreen()` pada wrapper peta, dan ukuran peta dihitung ulang otomatis (poin a). Uji di dalam modal: Bootstrap modal tetap terbuka di belakang, dan menekan Esc keluar dari fullscreen terlebih dahulu sebelum menutup modal.

## 4. Langkah Migrasi di Base App

1. **Install paket** (base app memakai React 18.2):
    ```bash
    npm install leaflet@^1.9.4 react-leaflet@^4.2.1
    npm install -D @types/leaflet
    ```
    `react-leaflet` v5 membutuhkan React 19, jadi gunakan v4 selama base app masih React 18. Boilerplate sudah memakai React 19 + `react-leaflet` ^5; setelah base app naik ke React 19, pakai `react-leaflet@^5.0.0`.
2. **Salin dari boilerplate**:
    - `src/common/misc/OpenStreetMap.logic.tsx`
    - `src/common/misc/CoverageMapLayer.logic.tsx`
    - tipe `OpenStreetMap*Props` dan `CoverageMap*Props` dari `src/common/misc/type/misc.type.ts`
    - `src/config/openStreetMap.config.ts`, `src/config/coverage.config.ts`
    - `src/service/api/openStreetMap/` dan `src/type/openStreetMap.type.ts`
    - `openOSMLocationBlank` dari `src/helper/openMapLocation.ts`
    - blok SCSS `// Open Street Map` dari `src/asset/theme/theme-config.scss`
3. **Sesuaikan import** dengan struktur base app (mis. `@/helper/actionModal.helper` dan `@/helper/condition.helper` di base app, bukan `@/helper/base/...`).
4. **Env**: tambahkan `VITE_OSM_TILE_URL` dan `VITE_BASE_API_OSM_GEOCODER` ke semua file `.env*`. Base app membaca `import.meta.env` langsung (tidak ada `env.config.ts`), jadi sesuaikan import `OSM_TILE_URL` / `BASE_API_OSM_GEOCODER` di komponen dan endpoint.
5. **Perbaiki tipe** sesuai bagian 3e.
6. **Ubah `ModalWithActionCheckCoverage.tsx`**:
    ```tsx
    <OpenStreetMapLogic
        lat={location.lat}
        lng={location.lng}
        isClearMarker={isCloseModal}
        isDisableClickMap
        withTargetMarker={false}
        inputLocation={(lat, lng) =>
            lat && lng ? _handleSubmit({ latitude: lat, longitude: lng }) : null
        }>
        <CoverageMapLayerLogic
            fdbs={detailLocation?.fdbs || []}
            poles={detailLocation?.poles || []}
            boundaries={detailLocation?.boundaries || []}
        />
    </OpenStreetMapLogic>
    ```
    Simpan `lat`/`lng` hasil `inputLocation` di state modal supaya marker lokasi tampil, dan tambahkan cleanup listener modal (bagian 3b).
7. **Uji** (lihat checklist).
8. Jika tidak ada lagi pemakai Google Maps di base app, hapus `@react-google-maps/api`, `@types/google.maps`, `config/googleMap.config.ts`, dan env API key Google.

## 5. Checklist Uji

-   [ ] Buka modal: peta tampil penuh tanpa area abu-abu (invalidateSize)
-   [ ] Cari alamat → hasil dipilih → panel kiri dan marker FDB/tiang/batas tampil
-   [ ] Warna FDB sesuai `availablePorts` (merah < 1, kuning < 3, hijau ≥ 3)
-   [ ] Klik pin FDB → popup berisi port dan PON usage; klik tiang → popup nama dan koordinat
-   [ ] Link koordinat di popup membuka openstreetmap.org
-   [ ] Tutup lalu buka modal lagi: peta kosong dan tetap tampil penuh
-   [ ] Fullscreen di dalam modal: masuk, keluar, ukuran peta benar
-   [ ] Pindah lokasi cepat berkali-kali: panel menampilkan hasil lokasi terakhir
-   [ ] Atribusi "© OpenStreetMap contributors" tampil
-   [ ] Volume request sesuai aturan penyedia (lihat [open-street-map.md](open-street-map.md))

## 6. Referensi di Boilerplate

| File                                                                | Isi                                               |
| ------------------------------------------------------------------- | ------------------------------------------------- |
| `src/page/example/coverageAreaOsm/ExampleCoverageAreaOsm.page.tsx`  | Halaman contoh (tanpa modal)                      |
| `src/page/example/coverageAreaOsm/component/CardCoverageDetail.tsx` | Panel Detail Location                             |
| `src/common/misc/CoverageMapLayer.logic.tsx`                        | Layer FDB, tiang, batas, dan popup                |
| `src/common/misc/OpenStreetMap.logic.tsx`                           | Peta dasar + `children`, auto-resize, fullscreen  |
| `src/config/coverage.config.ts`                                     | Aturan warna FDB, ukuran ikon, warna/radius batas |
| `src/service/api/network/network.api.ts`                            | `checkCoverageDetail`                             |
