# Prinsip SDD (Constitution)

Prinsip yang wajib diikuti AI dan developer di setiap tahap SDD. Detail teknis tidak ditulis ulang di sini; setiap poin menunjuk ke sumbernya. Nomor bagian dipertahankan karena dirujuk template (mis. "principles.md bagian 5").

## 1. Urutan Kerja

1. **Inisialisasi dulu.** Jika project belum diinisialisasi (deteksi di `CLAUDE.md`), jalankan skill `init-service` sebelum pekerjaan lain.
2. **Tidak ada kode sebelum plan `Approved`.** Pengecualian: placeholder pattern `coming-soon` dan perbaikan yang diminta langsung oleh user.
3. **Kerjakan hanya task yang disetujui.** User biasanya menjawab dengan nomor ("kerjakan 1–4", "skip 6"). Centang task yang selesai di `tasks.md`.
4. **Breakdown sebelum eksekusi.** Untuk perubahan banyak file atau yang mengubah perilaku, tampilkan daftar file dan perubahan dulu.
5. **Pertanyaan terbuka tidak ditebak.** Tulis di bagian "Pertanyaan Terbuka" spec dan tanyakan ke user. Asumsi yang terpaksa diambil ditandai `(asumsi)`.
6. **General spec jadi rujukan.** Sebelum menyusun `000-project/product.md` atau `spec.md`, baca bagian terkait di `docs/general-specs/<service>-general-spec.md`. File itu **read-only**: jangan diedit. Jika spec FE, permintaan user, atau kode berbeda dengan general spec, laporkan ke user dan jangan menyesuaikan diam-diam (lihat `docs/general-specs/README.md`).
7. **Baca rule sebelum menulis kode.** Hanya `.claude/rules/core.md` yang selalu dimuat. Sebelum membuat atau mengubah kode di `src/`, panggil skill `gx-coding` dan baca reference sesuai tabel routing di `SKILL.md` (lihat bagian 2).

## 2. Kode

Aturan kode tidak ditulis ulang di sini:

-   Aturan inti (format, larangan, pola, penamaan, import, lokasi file baru): `.claude/rules/core.md`, selalu dimuat.
-   Detail per jenis tugas (page, tab, form, modal, komponen, API, hook, store, context): skill `gx-coding`, lewat tabel routing di `SKILL.md`.
-   Komponen dan pola tampilan: skill `design-system`.
-   Maksimal 2 `useEffect` per hook/komponen; coba alternatif dulu, tanya user sebelum menambah yang ke-3 (`gx-coding` → `coding-standard.md` bagian useEffect).

## 3. Komponen Shared

Komponen di `component/`, `common/`, `hook/base/`, `helper/base/`, dan `config/base/` dipakai banyak fitur. Sebelum mengubahnya:

1. Cari semua pemakaiannya (grep nama komponen/prop).
2. Tulis dampaknya di bagian "Dampak Komponen Shared" pada `plan.md`.
3. Utamakan prop baru yang opsional dengan default perilaku lama, bukan mengubah perilaku yang sudah ada.

## 4. Nama Service

Saat inisialisasi, ganti `customer` **per lokasi** yang terdaftar di `bootstrap.md`, bukan find & replace seluruh project. `customer` yang merupakan data domain (mis. `customerUUID`, `VITE_LINK_REDIRECT_CUSTOMER`) tidak boleh diganti.

## 5. Dokumentasi Domain

Aturan menulis kode ada di `.claude/rules/core.md` dan skill `gx-coding`. `docs/` bawaan boilerplate hanya berisi index, `general-specs/`, `specs/`, dan dokumen pendukung. Dokumen domain (`<service>-feature.md`, `glossary.md`, `<domain>-logic.md`) dibuat dari [templates/docs/](../templates/docs/) **setelah dikonfirmasi user**.

Saat fitur berstatus `Done`, cek apakah fitur itu **fitur besar**, yaitu memenuhi salah satu:

-   punya 2 halaman atau lebih (mis. list + add + edit),
-   punya aturan bisnis atau perhitungan (pajak, diskon, prorate, status yang menentukan aksi),
-   sudah punya 2 change atau lebih di `change/`,
-   logikanya juga dipakai di service lain.

Jika ya:

-   **Dokumen domain belum ada** → tanya user: "Fitur ini sudah cukup besar. Buat `docs/<service>-feature.md`, `docs/glossary.md`, dan/atau `docs/<domain>-logic.md` dari template?"
-   **Dokumen domain sudah ada** → usulkan bagian yang perlu diperbarui, lalu tunggu persetujuan.

Jangan membuat atau mengubah dokumen domain tanpa persetujuan.

## 6. Verifikasi

Tidak ada test runner. Setiap fitur atau change dianggap selesai jika:

-   `npx tsc -p tsconfig.app.json --noEmit` lulus,
-   `npm run build` lulus,
-   `npm run check:standard -- --changed` tanpa error (pengecualian hanya lewat `docs/standard-exceptions.md`),
-   file yang diubah tidak menambah masalah lint baru (warning `react-hooks/exhaustive-deps` dikecualikan dan tidak di-disable),
-   acceptance criteria di spec sudah dicek (manual oleh user jika butuh UI).

Hasil verifikasi dilaporkan apa adanya. Jika gagal, tulis error-nya.

## 7. Git

-   Jangan commit atau push kecuali diminta.
-   Branch `feature/<scope>`, commit `feat(<scope>): ...`, dengan `<scope>` sama dengan nama folder spec tanpa nomor.
