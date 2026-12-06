# Logika Bisnis: <Domain>

<!--
Template dokumen domain. Salin ke docs/<domain>-logic.md HANYA setelah user menyetujui (.claude/skills/sdd/references/principles.md bagian 5).
Dibuat jika ada perhitungan atau aturan status yang tersebar di beberapa file.
Sumber: spec bagian 7 (Aturan Bisnis) dan plan bagian 6 (Mapping Aturan Bisnis) dari fitur terkait, ditambah change yang sudah Done.
Contoh acuan: gxone-fe-billing-management docs/invoice-logic.md.
-->

Dokumen ini menjelaskan perhitungan dan alur <domain> di frontend. Backend tetap sumber kebenaran untuk nominal akhir; frontend menghitung untuk preview dan menyusun payload.

<!-- Jika logika yang sama ada di service lain, sebutkan di sini dan aturan sinkronisasinya. -->

File utama:

| File | Isi |
| ---- | --- |
|      |     |

## 1. Konstanta

| Konstanta | Nilai | Arti | Lokasi                      |
| --------- | ----- | ---- | --------------------------- |
|           |       |      | `config/<domain>.config.ts` |

## 2. Alur

<!-- Langkah dari pengguna membuka form sampai payload dikirim. Sebut hook/fungsi yang terlibat. -->

1.

## 3. Perhitungan

### <Nama perhitungan>

```
<rumus>
```

| Input | Nilai contoh |
| ----- | ------------ |
|       |              |

Hasil: <!-- angka -->

## 4. Payload

| Field payload | Sumber | Catatan |
| ------------- | ------ | ------- |
|               |        |         |

## 5. Gotcha

Hal yang pernah menyebabkan bug atau sering keliru.

-
