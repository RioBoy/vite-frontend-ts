# Adopsi: Project Existing ke Boilerplate

| Meta              |                                   |
| ----------------- | --------------------------------- |
| Status            | Berjalan                          |
| Service           | `<service>`                       |
| Branch            | `task/rewrite-standard-code`      |
| Boilerplate       | `boilerplate/feature/ai-assisted` |
| Versi boilerplate | `<hash>`                          |
| History git sama  | Ya / Tidak                        |
| Dimulai           | YYYY-MM-DD                        |

> Dikelola skill `adopt-existing`. Satu panggilan `/adopt-existing` = satu step (Step 4: satu fitur). Commit setelah setiap step di-review.

## Step

| Step | Isi                    | Status | Tanggal | Commit |
| ---- | ---------------------- | ------ | ------- | ------ |
| 1    | Audit (read-only)      | Belum  |         |        |
| 2    | Pasang perkakas AI     | Belum  |         |        |
| 3    | Kode inti dan baseline | Belum  |         |        |
| 4    | Rewrite per fitur      | Belum  |         |        |
| 5    | Penutupan dan PR       | Belum  |         |        |

## Baseline

| Ukuran                                        | Step 1 | Step 3 | Step 5 |
| --------------------------------------------- | ------ | ------ | ------ |
| `tsc` error                                   |        |        |        |
| `npm run build`                               |        |        |        |
| `npm run lint` (error/warning)                |        |        |        |
| `check:standard` (error/warning/dikecualikan) |        |        |        |

## Keputusan

<!-- Jawaban user atas pertanyaan keputusan, satu baris per keputusan, dengan tanggal. -->

| No  | Pertanyaan | Keputusan | Tanggal |
| --- | ---------- | --------- | ------- |

## Folder Khusus Project

<!-- Folder/file yang tidak mengikuti struktur boilerplate dan tidak boleh disentuh, dari jawaban Step 1. -->

## Kontrak Luar (tidak boleh berubah)

<!-- Route, nama federation, env, key localStorage, endpoint yang dicatat di Step 1. -->

## Fitur

Urutan dari Step 3 (dependensi paling sedikit dulu).

| Urutan | Fitur (`src/page/...`) | Scope spec | Temuan awal (error/warning) | Status | Change | Commit |
| ------ | ---------------------- | ---------- | --------------------------- | ------ | ------ | ------ |
