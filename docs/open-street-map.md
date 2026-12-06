# OpenStreetMap: Status, Keputusan, dan Panduan Pemakaian Komersial

Dokumen ini mencatat implementasi OpenStreetMap (OSM) di boilerplate, keputusan yang masih terbuka, dan langkah yang perlu dilakukan untuk memakai OSM di produksi (komersial) lengkap dengan autocomplete alamat.

> Harga, kuota, dan aturan penyedia bisa berubah. Selalu cek halaman resmi penyedia sebelum memutuskan. Sumber ada di bagian akhir dokumen.

## 1. Status Implementasi Saat Ini

| Bagian            | File                                      | Keterangan                                                                                                                                                                     |
| ----------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Paket             | `package.json`                            | `leaflet@1.9.4`, `react-leaflet@4.2.1` (v5 butuh React 19), `@types/leaflet`                                                                                                   |
| Komponen peta     | `src/common/misc/OpenStreetMap.logic.tsx` | Props sama dengan `GoogleMapLogic`: `lat`, `lng`, `inputLocation(lat, lng, address)`, `withSearchPlace`, `withTargetMarker`, `isDisableClickMap`, `isClearMarker`, `className` |
| Service geocoding | `src/service/api/openStreetMap/`          | `searchPlaceOSM(query, limit)`, `reversePlaceOSM(lat, lng)`. Request tanpa token aplikasi, jeda minimal 1 detik                                                                |
| Tipe response     | `src/type/openStreetMap.type.ts`          | `NominatimPlaceResponse` (`place_id`, `lat`, `lon`, `display_name`)                                                                                                            |
| Konstanta         | `src/config/openStreetMap.config.ts`      | Atribusi, bahasa (`id,en`), limit hasil, interval request, zoom, koordinat default                                                                                             |
| Env               | `.env*`, `src/config/env.config.ts`       | `VITE_OSM_TILE_URL` → `OSM_TILE_URL`, `VITE_BASE_API_OSM_GEOCODER` → `BASE_API_OSM_GEOCODER`                                                                                   |
| Style             | `src/asset/theme/theme-config.scss`       | `.custom-open-street-map` (z-index peta, dropdown hasil pencarian)                                                                                                             |
| Halaman contoh    | `src/page/example/openStreetMap/`         | Menu **Example → OpenStreetMap** (`<ROUTE_APP>/example/open-street-map`)                                                                                                       |

Konfigurasi aktif:

-   **Tile:** server publik `tile.openstreetmap.org`
-   **Geocoding:** Nominatim publik (`nominatim.openstreetmap.org`)
-   **Pencarian:** dijalankan setelah Enter / tombol Search (bukan autocomplete)

Konfigurasi ini **hanya untuk development dan trafik rendah**. Server publik OSM tidak boleh dipakai untuk aplikasi produksi yang ramai, Nominatim publik dibatasi maksimal 1 request per detik, dan menurut wiki OSM tidak boleh dipakai untuk autocomplete.

## 2. Keputusan yang Masih Terbuka

### 2.1 Penyedia layanan

| Opsi                                                  | Tile                | Geocoding / autocomplete                             | Biaya                                                            | Cocok untuk                           |
| ----------------------------------------------------- | ------------------- | ---------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------- |
| **A. Tetap server publik OSM + Nominatim** (saat ini) | Publik OSM          | Nominatim publik, tanpa autocomplete                 | Gratis                                                           | Halaman contoh, development           |
| **B. Photon publik** untuk geocoding                  | Publik OSM          | Photon (komoot), autocomplete diizinkan selama wajar | Gratis, tanpa SLA                                                | Prototipe autocomplete                |
| **C. Penyedia komersial berbasis OSM**                | Dari penyedia       | Dari penyedia, ada autocomplete                      | Berbayar / kuota gratis terbatas, butuh API key atau domain auth | **Produksi**                          |
| **D. Self-host**                                      | Server tile sendiri | Nominatim / Photon sendiri                           | Biaya server + pemeliharaan                                      | Volume besar, data tidak boleh keluar |

Rekomendasi: **A** untuk halaman contoh boilerplate, **C** untuk project produksi.

### 2.2 Cara pencarian alamat

| Opsi                                 | Perilaku                     | Syarat                                                                          |
| ------------------------------------ | ---------------------------- | ------------------------------------------------------------------------------- |
| **Enter / tombol Search** (saat ini) | 1 request per pencarian      | Bisa dengan Nominatim publik                                                    |
| **Autocomplete saat mengetik**       | Saran muncul sambil mengetik | Butuh Photon atau penyedia komersial, plus debounce dan pembatalan request lama |

## 3. Panduan Memakai OpenStreetMap Secara Komersial dengan Autocomplete

### Langkah 1: Tentukan kebutuhan

-   Perkiraan volume: jumlah pengguna, berapa kali peta dibuka (tile), berapa kali pencarian dan reverse geocoding per hari.
-   Wilayah utama (mis. Bali / Indonesia), karena kualitas data alamat OSM berbeda per wilayah.
-   Kebutuhan fitur: hanya peta + marker, atau juga autocomplete, reverse geocoding, citra satelit.
-   Batasan data: apakah alamat pelanggan boleh dikirim ke layanan pihak ketiga.
-   Anggaran bulanan.

### Langkah 2: Pilih penyedia

Penyedia berikut menyediakan tile dan geocoding berbasis data OSM dengan autocomplete:

| Penyedia        | Tile                     | Autocomplete                                                    | Autentikasi                                                                    | Catatan                                                                                                     |
| --------------- | ------------------------ | --------------------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| **MapTiler**    | Raster & vector          | Geocoding API dengan opsi `autocomplete` (default aktif di SDK) | API key (`key`)                                                                | Endpoint forward: `GET /geocoding/{query}.json`                                                             |
| **Stadia Maps** | Raster & vector          | `GET https://api.stadiamaps.com/geocoding/v1/autocomplete`      | **Domain-based auth** untuk website (tanpa key di kode), API key untuk backend | Autocomplete v2 jauh lebih murah per request dibanding v1 / forward geocoding                               |
| **LocationIQ**  | Ada                      | `GET https://api.locationiq.com/v1/autocomplete`                | API key (`key`)                                                                | Format search mirip Nominatim, tetapi response autocomplete **tidak dirancang sama** dengan endpoint search |
| **Geoapify**    | Ada                      | Autocomplete API (+ library `@geoapify/geocoder-autocomplete`)  | API key                                                                        | Klaim pemakaian komersial di paket gratis berbeda antar sumber, cek syarat terbaru                          |
| **Self-host**   | OpenMapTiles / Protomaps | Photon (autocomplete) + Nominatim (reverse)                     | Sendiri                                                                        | Butuh server, update data berkala                                                                           |

Kriteria memilih:

-   Kualitas hasil untuk alamat di wilayah utama (lihat Langkah 3).
-   Harga per 1.000 tile dan per 1.000 request autocomplete, serta kuota gratis.
-   Aturan **menyimpan hasil geocoding** ke database. Sebagian penyedia membatasi penyimpanan hasil, padahal aplikasi biasanya menyimpan alamat dan koordinat.
-   Ketersediaan reverse geocoding di penyedia yang sama.
-   SLA dan dukungan.

### Langkah 3: Uji coba kualitas data

1. Siapkan 20–50 alamat nyata dari data pelanggan (alamat rumah, nama jalan, nama tempat).
2. Bandingkan hasil penyedia kandidat dengan Google Maps: apakah alamat ditemukan, seberapa dekat koordinatnya, dan seberapa mudah dibaca teks alamatnya.
3. Uji juga reverse geocoding dari beberapa titik koordinat.
4. Catat hasilnya sebagai dasar keputusan.

### Langkah 4: Siapkan akun dan kunci

1. Daftar akun di penyedia terpilih dan pilih paket.
2. Buat API key khusus untuk aplikasi ini (pisahkan key development dan production).
3. **Batasi key**: aktifkan pembatasan domain / HTTP referrer (atau domain-based auth di Stadia Maps). Key yang dipakai di browser selalu bisa dilihat pengguna, jadi pembatasan domain adalah pengaman utamanya.
4. Aktifkan notifikasi kuota / tagihan di dashboard penyedia.
5. File `.env*` di boilerplate **dilacak git**. Jika key tidak boleh masuk repository, simpan di variabel environment CI/CD saat build, atau panggil penyedia lewat backend (proxy) sehingga key hanya ada di server.

### Langkah 5: Ubah konfigurasi dan kode di boilerplate

**a. Env** (semua file `.env*`) dan `src/config/env.config.ts`

```dotenv
VITE_OSM_TILE_URL=<url tile penyedia, termasuk key jika diminta>
VITE_BASE_API_OSM_GEOCODER=<base url geocoding penyedia>
VITE_OSM_API_KEY=<api key, kosongkan jika memakai domain-based auth>
```

Tambahkan konstanta `OSM_API_KEY` di `env.config.ts`.

**b. Atribusi** (`src/config/openStreetMap.config.ts`)

-   Ganti `OSM_TILE_ATTRIBUTION` dengan atribusi yang diminta penyedia.
-   Atribusi "© OpenStreetMap contributors" **tetap wajib** (lisensi ODbL).

**c. Service** (`src/service/api/openStreetMap/`)

-   Sesuaikan endpoint di `_openStreetMap.endPoint.ts` (mis. `SrvOSMAutocomplete`).
-   Tambahkan `autocompletePlaceOSM(query)` di `openStreetMap.api.ts`, dan sisipkan API key di parameter jika diperlukan.
-   **Buat adapter** yang mengubah response penyedia menjadi satu bentuk tetap, mis. `{ id, lat, lng, label }`, supaya komponen tidak bergantung pada format penyedia. Perhatikan:
    -   Nominatim: `lat`/`lon` string, alamat di `display_name`
    -   Response GeoJSON (Stadia/Pelias, MapTiler, Geoapify): koordinat di `geometry.coordinates` dengan urutan **`[lng, lat]`**, alamat di `properties.label` / `place_name` / `formatted`
-   Sesuaikan `OSM_GEOCODER_MIN_INTERVAL` dengan batas penyedia (penyedia komersial umumnya mengizinkan lebih dari 1 request per detik).

**d. Autocomplete di komponen** (`OpenStreetMap.logic.tsx` dan `CardSearchAddress` di halaman contoh)

-   Ganti pencarian on-submit menjadi pencarian saat mengetik:
    -   debounce 300–500 ms
    -   minimal 3 karakter
    -   batalkan request sebelumnya saat ada ketikan baru (AbortController / cancel token)
    -   tampilkan indikator loading dan "tidak ditemukan"
-   Opsional: navigasi keyboard (panah atas/bawah, Enter) di daftar saran.
-   Opsional: cache hasil per kata kunci selama sesi untuk menghemat request.
-   Gunakan parameter bias lokasi penyedia (mis. negara `id`, `proximity`, `focus.point`) supaya hasil Indonesia diutamakan.

**e. Reverse geocoding**

-   Arahkan `reversePlaceOSM` ke endpoint reverse penyedia dan pakai adapter yang sama.

### Langkah 6: Kepatuhan dan privasi

-   Tampilkan atribusi OSM dan penyedia di peta (Leaflet menampilkannya di pojok kanan bawah).
-   Baca syarat layanan penyedia, terutama soal **penyimpanan hasil geocoding** dan cache tile.
-   Alamat yang diketik pengguna dikirim ke penyedia. Pastikan sesuai kebijakan privasi perusahaan; gunakan proxy backend jika data tidak boleh langsung keluar dari browser.

### Langkah 7: Kontrol biaya dan monitoring

-   Pantau pemakaian harian di dashboard penyedia dan pasang alert kuota.
-   Debounce, minimal karakter, dan cache (Langkah 5d) adalah penghemat utama biaya autocomplete.
-   Catat error dari penyedia (HTTP 401/403 = key/domain, 429 = kuota/rate limit).

### Langkah 8: Migrasi dari Google Maps

1. Ganti import `GoogleMapLogic` → `OpenStreetMapLogic`. Props sama, jadi halaman tidak perlu diubah.
2. Untuk pengganti `SearchPlaces`, buat komponen input autocomplete di `common/dataForm/` yang memakai service OSM.
3. Kode yang membaca objek hasil Google (`res.formatted_address`, `address_components`) harus disesuaikan ke bentuk adapter.
4. Koordinat yang sudah tersimpan **tidak perlu dimigrasi**: Google dan OSM sama-sama memakai WGS84.
5. Fitur yang tidak ada padanannya: Street View; citra satelit hanya jika penyedia menyediakan layer citra.
6. Setelah semua halaman pindah, hapus `@react-google-maps/api`, `@types/google.maps`, dan `VITE_GOOGLE_API_KEY` jika tidak dipakai lagi.

## 4. Checklist

-   [ ] Kebutuhan dan volume sudah dihitung (Langkah 1)
-   [ ] Penyedia dipilih berdasarkan uji coba data (Langkah 2–3)
-   [ ] API key dibuat, dibatasi domain, dan alert kuota aktif (Langkah 4)
-   [ ] Env dan `env.config.ts` diperbarui (Langkah 5a)
-   [ ] Atribusi penyedia + OSM tampil (Langkah 5b, 6)
-   [ ] Service + adapter response dibuat (Langkah 5c)
-   [ ] Autocomplete dengan debounce, minimal karakter, dan pembatalan request (Langkah 5d)
-   [ ] Reverse geocoding memakai penyedia yang sama (Langkah 5e)
-   [ ] Syarat penyimpanan data dan privasi sudah dicek (Langkah 6)
-   [ ] Monitoring biaya aktif (Langkah 7)
-   [ ] Halaman yang memakai Google Maps sudah dimigrasi (Langkah 8)

## 5. Sumber

-   [OSMF Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/)
-   [OSM Wiki – Tile usage policy](https://wiki.openstreetmap.org/wiki/Tile%20Usage%20Policy)
-   [OSM Wiki – Nominatim](https://wiki.openstreetmap.org/wiki/Nominatim)
-   [OSM Wiki – Photon](https://wiki.openstreetmap.org/wiki/Photon)
-   [Photon GitHub wiki](https://github.com/komoot/photon/wiki)
-   [react-leaflet (kompatibilitas v4/v5)](https://tessl.io/registry/tessl/npm-react-leaflet)
-   [MapTiler – Geocoding API](https://docs.maptiler.com/guides/geocoding/geocoding-api)
-   [MapTiler – GeocodingOptions (client-js)](https://docs.maptiler.com/client-js/api/types/services_geocoding.GeocodingOptions/)
-   [MapTiler – Tuning geocoding searches](https://www.maptiler.com/news/2026/06/tuning-geocoding-searches-a-guide-to-better-results/)
-   [Stadia Maps – Authentication](https://docs.stadiamaps.com/authentication/)
-   [Stadia Maps – Geocoding & Autocomplete](https://docs.stadiamaps.com/geocoding-search-autocomplete/overview)
-   [Stadia Maps – Geocoding products](https://stadiamaps.com/products/geocoding-search/)
-   [LocationIQ – Autocomplete API](https://docs.locationiq.com/docs/autocomplete)
-   [Geoapify](https://geoapify.com/)
-   [OSM Wiki – Geoapify](https://wiki.openstreetmap.org/wiki/Geoapify)
