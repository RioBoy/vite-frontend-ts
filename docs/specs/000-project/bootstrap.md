# Bootstrap: Inisialisasi Service

| Meta              |                      |
| ----------------- | -------------------- |
| Status            | Belum diinisialisasi |
| Varian            | -                    |
| Nama service      | -                    |
| Nama tampilan     | -                    |
| Port dev          | -                    |
| Folder contoh     | -                    |
| Tanggal           | -                    |
| Versi boilerplate | -                    |

Checklist ini dijalankan AI satu kali, setelah user menjawab pertanyaan di skill `init-service`. Sumber langkah manual: `README.md` root (_Installation_ dan _Service Naming Convention_).

Notasi: `<service>` = nama service kebab-case (mis. `customer-support`), `<Nama Tampilan>` = nama tampilan (mis. `Customer Support Management`), `<port>` = port dev (default `7000`), `<branch>` = branch varian boilerplate (`master` untuk standalone, `mfe` untuk micro-frontend; lihat `docs/ai-assisted.md` bagian _Sumber Boilerplate_).

Checklist ini untuk varian **micro-frontend** (`mfe`): aplikasi di-expose lewat Module Federation dan dimuat host di `/<service>/*`. Saat development aplikasi berjalan sendiri di `http://localhost:<port>/<service>` dengan halaman login.

**Urutan:** semua edit file dulu (bagian 1–3), baru instalasi dependency setelah **bertanya ke user** (bagian 4), lalu build (bagian 6) dan link preview (bagian 7).

## 1. Service Naming Convention

Ganti `customer` **hanya** di lokasi berikut. Nama service dipakai sebagai namespace tema dan localStorage (`ls_<service>_*`).

| #   | File                                                          | Yang diganti                                                             |
| --- | ------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1   | `.env`, `.env.development`, `.env.staging`, `.env.production` | `VITE_STYLE_THEME_MODE=<service>`, `VITE_ROUTE_APP=/<service>`           |
| 2   | `src/asset/theme/theme-config.scss`                           | `$theme-main-wrapper: '<service>'` (sama dengan `VITE_STYLE_THEME_MODE`) |
| 3   | `src/asset/theme/custom/_tree-select.custom.scss`             | `.<service>-antd` (aturan terang dan gelap)                              |
| 4   | `vite.config.ts`                                              | `federationName = 'gxone-fe-<service>'` (nama remote yang dirujuk host)  |

-   [ ] Lokasi 1–4 selesai

## 2. Lokasi Tambahan

| #   | File                                          | Yang diganti                                                                                                                                                                                          |
| --- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 5   | `.env.development`, `.env.staging`            | `DOMAIN=https://<service>...` (bagian subdomain; `VITE_DOMAIN_URL` ikut, dipakai sebagai URL remote)                                                                                                  |
| 6   | `package.json`                                | `"name": "gxone-fe-<service>"`; `"version": "0.0.0"` (project baru mulai dari nol, bukan versi boilerplate); port di script `dev` (`vite --port <port>`)                                              |
| 7   | `index.html`                                  | `<title>GX ONE - <Nama Tampilan></title>`                                                                                                                                                             |
| 8   | `README.md` root                              | Judul `# BOILERPLATE VITE + TYPESCRIPT` → `# GX ONE - <NAMA TAMPILAN>`; port di bagian _Demo On Development_ dan _Domain + Path URL_, contoh `customer` di bagian _Module Federation_; isi lain tetap |
| 9   | `CLAUDE.md`                                   | Kalimat pembuka → aplikasi **GX ONE - <Nama Tampilan>** (`gxone-fe-<service>`), varian micro-frontend; port di blok Commands                                                                          |
| 10  | `docs/general-specs/customer-general-spec.md` | Rename file (`git mv`) → `<service>-general-spec.md`; judul `<Nama Tampilan>` diisi nama tampilan                                                                                                     |

-   [ ] Lokasi 5–10 selesai

## 3. Folder Contoh

Jika user memilih **hapus**, jalankan `docs/README.md` checklist nomor 5 dan hapus juga `docs/specs/001-example-test/`. Bersihkan sisa contoh di luar folder itu:

-   Konstanta `LINK_REDIRECT_CUSTOMER` (beserta komentarnya) di `src/config/env.config.ts`.
-   Baris `src/page/example/...` di tabel Daftar `docs/standard-exceptions.md`.

Dikerjakan sebelum build supaya build ikut memverifikasi penghapusan, lalu jalankan `npm run check:standard`. Jika **simpan**, lewati.

-   [ ] Selesai / dilewati

## 4. Instalasi Dependency (tanya user dulu)

1. **Tanyakan ke user** sebelum menjalankan `npm install`. Pada opsi skip, sertakan keterangan bahwa build dan dev server tidak bisa jalan sebelum instalasi.
2. Respons user:

    - **Setuju** → jalankan `npm install`.
    - **Ditolak oleh permission** → jangan ulangi. Berikan perintahnya untuk dijalankan user sendiri di terminal, lalu tunggu konfirmasi "sudah".
    - **User memilih skip / nanti** → lanjut ke bagian 5 dan catat instalasi sebagai **tertunda**. Instalasi akan ditanyakan lagi di awal bagian 6.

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

Jika instalasi di bagian 4 tertunda (atau `node_modules` belum ada), **tanyakan lagi ke user** sebelum build.

-   **Setuju** → jalankan `npm install`, lalu lanjut build.
-   **Ditolak oleh permission** → berikan perintahnya, tunggu konfirmasi "sudah", lalu lanjut build.
-   **Tetap skip** → **jangan jalankan build**. Ubah Status di tabel Meta menjadi `Menunggu instalasi`, lalu berikan urutan perintah `npm install` → `npm run build` → `npm run dev`, beserta link preview dari bagian 7 dengan catatan bahwa hasil inisialisasi belum terverifikasi build.

### Jalankan build

```bash
npx tsc -p tsconfig.app.json --noEmit
npm run build
```

-   [ ] `tsc` lulus
-   [ ] `npm run build` lulus

Jika gagal, laporkan error apa adanya beserta file yang kemungkinan terkait (biasanya SCSS hasil penggantian nama). Jangan tandai Status sebagai sudah diinisialisasi sebelum build lulus.

## 7. Penutup dan Preview

-   [ ] Isi tabel Meta di atas (Varian `mfe`), ubah Status menjadi `Sudah diinisialisasi`. **Versi boilerplate** diisi dari `.boilerplate-version` (dicatat sebelum `.git` dihapus, README root _Installation_ Step 0), atau `git rev-parse --short boilerplate/<branch>` jika file itu tidak ada; lalu hapus `.boilerplate-version`. Versi ini titik awal saat sinkron (skill `sync-boilerplate`)
-   [ ] Isi bagian 1 `docs/specs/000-project/architecture.md` (Identitas Service)
-   [ ] Berikan ke user cara preview di browser:

    ```bash
    npm run dev
    ```

    | Halaman                     | URL                                                 |
    | --------------------------- | --------------------------------------------------- |
    | Awal                        | `http://localhost:<port>/` (diarahkan ke dashboard) |
    | Login                       | `http://localhost:<port>/<service>/login`           |
    | Dashboard                   | `http://localhost:<port>/<service>/dashboard`       |
    | Contoh list (jika disimpan) | `http://localhost:<port>/<service>/example/test`    |

    Login lewat halaman login, atau isi `ls_token` di localStorage dengan token auth (`docs/README.md` bagian Login Saat Development).

-   [ ] Tanyakan ke user apakah general spec sudah tersedia. Jika ya, minta user menempelkannya ke `docs/general-specs/<service>-general-spec.md` (read-only bagi AI)
-   [ ] Tawarkan ke user untuk mengisi `product.md` (dari general spec jika ada) dan sisa `architecture.md` (base API, permission, menu)
