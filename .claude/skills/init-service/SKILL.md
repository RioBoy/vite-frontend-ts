---
name: init-service
description: Inisialisasi service baru dari boilerplate GX ONE (mengganti nama service contoh `customer`, port, folder contoh, instalasi, build). Pakai saat user minta inisialisasi project, atau saat project terdeteksi belum diinisialisasi (package.json name masih `vite-frontend-ts`, VITE_STYLE_THEME_MODE di .env masih `customer`, atau docs/specs/000-project/bootstrap.md berstatus `Belum diinisialisasi` / `Menunggu instalasi`).
---

# Inisialisasi Service

Skill ini untuk varian **standalone** (branch `master`). Project varian `mfe` (ada `src/ShareApp.tsx` atau plugin federation di `vite.config.ts`) memakai checklist dari branch `mfe` boilerplate.

Boilerplate memakai `customer` sebagai **nama service contoh**. Sebelum pekerjaan lain, project diinisialisasi dengan nama service sebenarnya. Status dan checklist disimpan di `docs/specs/000-project/bootstrap.md` (salinan dari [templates/bootstrap.md](templates/bootstrap.md)).

## Deteksi

Project **belum diinisialisasi** jika salah satu benar:

-   `package.json` → `name` masih `vite-frontend-ts`
-   `VITE_STYLE_THEME_MODE` di `.env` masih `customer`
-   `docs/specs/000-project/bootstrap.md` berstatus `Belum diinisialisasi`

Status `Menunggu instalasi`: edit file sudah selesai, dependency belum dipasang. Langsung ke langkah 2.

Status: `Belum diinisialisasi` → (`Menunggu instalasi`) → `Sudah diinisialisasi`.

## Pertanyaan (satu kali, dalam satu pertanyaan)

| Input                        | Wajib | Contoh                        | Default jika kosong                                   |
| ---------------------------- | ----- | ----------------------------- | ----------------------------------------------------- |
| Nama service (kebab-case)    | Ya    | `billing`, `customer-support` | Rekomendasi dari nama folder workspace (lihat bawah)  |
| Nama tampilan                | Tidak | `Billing Management`          | Diturunkan dari nama service (`<Service> Management`) |
| Port dev                     | Tidak | `4040`                        | `7000`                                                |
| Folder contoh `page/example` | Tidak | simpan / hapus                | Simpan sebagai referensi                              |

**Rekomendasi nama service**: buang awalan `gxone-fe-` dan akhiran `-management` dari nama folder workspace; sisanya dipakai apa adanya. Jangan merekomendasikan nama yang masih mengandung `gxone-fe-` atau `-management`. Rekomendasi tetap ditanyakan (ditandai "Recommended"), bukan langsung dipakai.

| Nama folder workspace                  | Rekomendasi nama service | Nama tampilan                 |
| -------------------------------------- | ------------------------ | ----------------------------- |
| `gxone-fe-workspace-management`        | `workspace`              | `Workspace Management`        |
| `gxone-fe-billing-management`          | `billing`                | `Billing Management`          |
| `gxone-fe-customer-support-management` | `customer-support`       | `Customer Support Management` |
| `vite-frontend-ts` / pola lain         | Tidak ada rekomendasi    | -                             |

## Repo dan Remote (dicek sebelum langkah lain)

Project baru dibuat dengan **history bersih** (README root, _Installation_ Step 0): clone `--depth 1`, versi boilerplate dicatat di `.boilerplate-version`, `.git` dihapus, `git init`, remote `origin` ke repo service dan remote `boilerplate`. Langkah git itu dijalankan developer, bukan Claude. Claude hanya memeriksa dan bertanya:

| Kondisi                                                                                    | Tindakan                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `git remote get-url origin` masih mengarah ke repo boilerplate                             | Peringatkan (push bisa terkirim ke boilerplate). Berikan perintah README Step 0; jangan menghapus `.git` atau mengubah remote sendiri tanpa persetujuan eksplisit user                                            |
| Ada history boilerplate (`git rev-list --count HEAD` > 1 dan commit-nya milik boilerplate) | Tanyakan apakah memang sengaja memakai history boilerplate. Jika tidak, berikan perintah README Step 0                                                                                                            |
| Remote `boilerplate` belum ada                                                             | Tanya, lalu `git remote add boilerplate <url>` (URL dan `<branch>`: `docs/ai-assisted.md`, _Sumber Boilerplate_)                                                                                                  |
| `.boilerplate-version` ada                                                                 | Pakai isinya sebagai **Versi boilerplate**, lalu hapus file itu di langkah Penutup                                                                                                                                |
| `.boilerplate-version` tidak ada                                                           | Versi boilerplate = `git rev-parse --short boilerplate/<branch>` setelah `git fetch boilerplate <branch>` (`<branch>` = `master` untuk standalone), dan sebutkan ke user bahwa versi diambil dari remote saat ini |

## Langkah

Ikuti checklist di `docs/specs/000-project/bootstrap.md` (sumber langkah manual: `README.md` root, _Installation_ dan _Service Naming Convention_). Centang tiap bagian setelah selesai.

1. **Edit file**: ganti `customer` **per lokasi** yang terdaftar di checklist, bukan find & replace seluruh project. `customer` yang merupakan data domain (`customerUUID`, `VITE_LINK_REDIRECT_CUSTOMER`) tidak diganti. Reset versi `package.json` ke `0.0.0`, hapus folder contoh (dan `docs/specs/001-example-test/`) jika dipilih.
2. **Tanya user** lalu instal: `npm install`.
    - Ditolak permission → berikan perintahnya, tunggu konfirmasi user.
    - User memilih skip → lanjutkan tahap lain, lalu **tanya lagi sebelum build**.
    - Tetap skip → jangan build; ubah status menjadi `Menunggu instalasi` dan berikan urutan perintah install → build → dev.
3. **Build**: `npx tsc -p tsconfig.app.json --noEmit` dan `npm run build`. Laporkan hasilnya apa adanya.
4. **Penutup**: isi meta bootstrap (nama service, tampilan, port, folder contoh, tanggal, **Versi boilerplate** dari bagian Repo dan Remote), hapus `.boilerplate-version` jika ada, ubah status menjadi `Sudah diinisialisasi`, lalu berikan link preview `http://localhost:<port>/dashboard` (jalankan dengan `npm run dev`).
5. Tawarkan langkah berikutnya: isi `000-project` lewat skill `sdd` (`/sdd project`).

Jangan commit kecuali diminta. Saran commit pertama: `chore: initialize <service> from boilerplate <versi>`.
