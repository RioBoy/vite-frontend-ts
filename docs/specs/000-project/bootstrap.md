# Bootstrap: Inisialisasi Service

| Meta              |                      |
| ----------------- | -------------------- |
| Status            | Belum diinisialisasi |
| Nama service      | -                    |
| Nama tampilan     | -                    |
| Port dev          | -                    |
| Folder contoh     | -                    |
| Tanggal           | -                    |
| Versi boilerplate | -                    |

Checklist ini dijalankan AI satu kali, setelah user menjawab pertanyaan di skill `init-service`. Sumber langkah manual: `README.md` root (_Installation_ dan _Service Naming Convention_).

Notasi: `<service>` = nama service kebab-case (mis. `customer-support`), `<Nama Tampilan>` = nama tampilan (mis. `Customer Support Management`), `<port>` = port dev (default `7000`).

**Urutan:** semua edit file dulu (bagian 1–3), baru instalasi dependency setelah **bertanya ke user** (bagian 4), lalu build (bagian 6) dan link preview (bagian 7).

## 1. Service Naming Convention

Ganti `customer` **hanya** di lokasi berikut.

| #   | File                                                          | Yang diganti                                                                                                                              |
| --- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `vite.config.ts`                                              | Uncomment `import federation ...` dan blok `federation({...})` (README root _Installation_ Step 2), lalu isi `name: 'gxone-fe-<service>'` |
| 2   | `.env`, `.env.development`, `.env.staging`, `.env.production` | `VITE_STYLE_THEME_MODE=<service>`, `VITE_ROUTE_APP=/<service>`                                                                            |
| 3   | `src/App.tsx`                                                 | `<Page404Layout to="/<service>" />`                                                                                                       |
| 4   | `src/asset/theme/theme-config.scss`                           | `$theme-attribute-name: 'data-bs-theme-<service>'`, `$theme-main-wrapper: '<service>'`, class `.<service>`                                |
| 5   | `src/asset/theme/custom/_tree-select.custom.scss`             | `.<service>-antd...`, `:root[data-bs-theme-<service>='dark']`                                                                             |
| 6   | `src/path/example.path.ts`                                    | `main: '/<service>/example'` (lewati jika folder contoh dihapus)                                                                          |

-   [ ] Lokasi 1–6 selesai

## 2. Lokasi Tambahan

| #   | File                                          | Yang diganti                                                                                                                                             |
| --- | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 7   | `.env.development`, `.env.staging`            | `DOMAIN=https://<service>...` (bagian subdomain)                                                                                                         |
| 8   | `package.json`                                | `"name": "gxone-fe-<service>"`; `"version": "0.0.0"` (project baru mulai dari nol, bukan versi boilerplate); port di script `dev` (`vite --port <port>`) |
| 9   | `index.html`                                  | `<title>GX ONE - <Nama Tampilan></title>`                                                                                                                |
| 10  | `README.md` root                              | Judul `# BOILERPLATE VITE + TYPESCRIPT` → `# GX ONE - <NAMA TAMPILAN>`; port di bagian _Domain + Path URL_; isi lain tetap                               |
| 11  | `CLAUDE.md`                                   | Kalimat pembuka → micro-frontend **GX ONE - Service <Nama Tampilan>** (`gxone-fe-<service>`); port di blok Commands                                      |
| 12  | `docs/general-specs/customer-general-spec.md` | Rename file (`git mv`) → `<service>-general-spec.md`; judul `<Nama Tampilan>` diisi nama tampilan                                                        |

-   [ ] Lokasi 7–12 selesai

## 3. Folder Contoh

Jika user memilih **hapus**, jalankan `docs/README.md` checklist nomor 5 dan hapus juga `docs/specs/001-example-test/`. Bersihkan sisa contoh di luar folder itu:

-   Konstanta `LINK_REDIRECT_CUSTOMER` (beserta komentarnya) di `src/config/env.config.ts`.
-   Baris `src/page/example/...` di tabel Daftar `docs/standard-exceptions.md`.

Dikerjakan sebelum build supaya build ikut memverifikasi penghapusan, lalu jalankan `npm run check:standard`. Jika **simpan**, lewati.

-   [ ] Selesai / dilewati

## 4. Instalasi Dependency (tanya user dulu)

1. Cek apakah plugin federation sudah ada: `@originjs/vite-plugin-federation` tercantum di `package.json` **dan** folder `node_modules/@originjs/vite-plugin-federation` ada.
2. **Tanyakan ke user** sebelum menjalankan, sebutkan perintah yang akan dijalankan. Pada opsi skip, sertakan keterangan bahwa build akan error jika instalasi dilewati.

    ```bash
    npm install @originjs/vite-plugin-federation@1.3.6   # lewati jika sudah ada (langkah 1)
    npm install
    ```

3. Respons user:

    - **Setuju** → jalankan berurutan.
    - **Ditolak oleh permission** → jangan ulangi. Berikan perintah di atas untuk dijalankan user sendiri di terminal, lalu tunggu konfirmasi "sudah".
    - **User memilih skip / nanti** → sampaikan peringatan berikut, lalu lanjut ke bagian 5 dan catat instalasi sebagai **tertunda**. Instalasi akan ditanyakan lagi di awal bagian 6.

        > ⚠️ Instalasi dilewati. Federation sudah di-uncomment di `vite.config.ts`, jadi `npm run build` dan `npm run dev` **akan error** karena plugin `@originjs/vite-plugin-federation` tidak ditemukan, sampai `npm install @originjs/vite-plugin-federation@1.3.6` dan `npm install` dijalankan. Saya akan menanyakan instalasi ini lagi sebelum tahap build.

-   [ ] Plugin federation terpasang (versi `1.3.6`), atau ditandai tertunda
-   [ ] `npm install` selesai (`package-lock.json` diperbarui), atau ditandai tertunda

## 5. Pengecekan Sisa `customer`

Grep kata `customer` (abaikan `node_modules`, `dist`, `.git`). Sisanya hanya boleh ada di daftar pengecualian. Di luar daftar → tanya user.

| Pengecualian (jangan diganti)   | Alasan                                                             |
| ------------------------------- | ------------------------------------------------------------------ |
| `src/page/example/**`           | Data domain contoh (`customerUUID`, `VITE_LINK_REDIRECT_CUSTOMER`) |
| `README.md` root (selain judul) | Penjelasan konvensi nama service                                   |
| `.claude/**`, `docs/**`         | Dokumentasi yang menjelaskan `customer` sebagai contoh             |

-   [ ] Selesai

## 6. Build

### Cek ulang instalasi

Federation sudah di-uncomment di `vite.config.ts`, jadi build **pasti gagal** jika plugin belum terpasang. Sebelum build:

1. Jika instalasi di bagian 4 tertunda (atau plugin belum ada di `node_modules`), **tanyakan lagi ke user**: semua edit file sudah selesai, instalasi dibutuhkan agar `npm run build` tidak error. Sebutkan perintahnya.
2. Respons user:

    - **Setuju** → jalankan instalasi, lalu lanjut build.
    - **Ditolak oleh permission** → berikan perintahnya, tunggu konfirmasi "sudah", lalu lanjut build.
    - **Tetap skip** → **jangan jalankan build**. Ubah Status di tabel Meta menjadi `Menunggu instalasi`, lalu berikan ke user urutan perintah yang harus dijalankan sendiri:

        ```bash
        npm install @originjs/vite-plugin-federation@1.3.6
        npm install
        npm run build
        npm run dev
        ```

        Sertakan link preview dari bagian 7, dengan catatan bahwa hasil inisialisasi belum terverifikasi build. Bagian 6 dan 7 dilanjutkan saat user kembali dan instalasi sudah selesai.

### Jalankan build

Jalankan langsung setelah instalasi selesai, untuk memastikan hasil inisialisasi tidak merusak apa pun.

```bash
npx tsc -p tsconfig.app.json --noEmit
npm run build
```

-   [ ] `tsc` lulus
-   [ ] `npm run build` lulus

Jika gagal, laporkan error apa adanya beserta file yang kemungkinan terkait (biasanya `vite.config.ts` atau SCSS hasil penggantian nama). Jangan tandai Status sebagai sudah diinisialisasi sebelum build lulus.

## 7. Penutup dan Preview

-   [ ] Isi tabel Meta di atas, ubah Status menjadi `Sudah diinisialisasi`. **Versi boilerplate** diisi dari `.boilerplate-version` (dicatat sebelum `.git` dihapus, README root _Installation_ Step 0), atau `git rev-parse --short boilerplate/feature/ai-assisted` jika file itu tidak ada; lalu hapus `.boilerplate-version`. Versi ini titik awal saat sinkron (skill `sync-boilerplate`)
-   [ ] Isi bagian 1 `docs/specs/000-project/architecture.md` (Identitas Service)
-   [ ] Berikan ke user cara preview di browser:

    ```bash
    npm run dev
    ```

    | Halaman                     | URL                                                 |
    | --------------------------- | --------------------------------------------------- |
    | Awal                        | `http://localhost:<port>/` (diarahkan ke dashboard) |
    | Login dev                   | `http://localhost:<port>/<service>/login`           |
    | Dashboard                   | `http://localhost:<port>/<service>/dashboard`       |
    | Contoh list (jika disimpan) | `http://localhost:<port>/<service>/example/test`    |

    Login lewat halaman login, atau isi `ls_token` di localStorage dengan token auth (`docs/README.md` bagian Login Saat Development).

-   [ ] Tanyakan ke user apakah general spec sudah tersedia. Jika ya, minta user menempelkannya ke `docs/general-specs/<service>-general-spec.md` (read-only bagi AI)
-   [ ] Tawarkan ke user untuk mengisi `product.md` (dari general spec jika ada) dan sisa `architecture.md` (base API, permission, menu)
