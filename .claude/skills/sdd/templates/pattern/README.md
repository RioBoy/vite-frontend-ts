# Memilih Pattern

Pattern adalah daftar pertanyaan wajib, komponen standar, dan edge case untuk satu jenis fitur. Pattern dirujuk dari meta `spec.md` dan pertanyaannya dijawab di bagian spec yang sesuai.

Pattern bekerja di tahap spec. Saat menulis kode, pilihan komponen dan susunan halaman mengikuti `.claude/skills/gx-coding/references/composition.md`.

| Pattern                                 | Dipakai saat                                                                 |
| --------------------------------------- | ---------------------------------------------------------------------------- |
| [list-page](list-page.md)               | Halaman daftar data dengan filter, detail, dan aksi per baris                |
| [form-page](form-page.md)               | Form tambah/edit dengan section, validasi, atau perhitungan                  |
| [setting-tab-crud](setting-tab-crud.md) | Master data atau konfigurasi kecil dalam tab di halaman Setting              |
| [batch-action](batch-action.md)         | Pilih banyak data, jalankan satu aksi, tampilkan hasil sukses/gagal per item |
| [coming-soon](coming-soon.md)           | Menu/halaman sudah diperlukan, tapi susunan halaman belum diputuskan         |

## Pertanyaan Penentu

Jika user belum yakin, tanyakan berurutan. Jawaban "ya" pertama menentukan pattern utama.

| No  | Pertanyaan                                                                    | Jika "ya"          |
| --- | ----------------------------------------------------------------------------- | ------------------ |
| 1   | Apakah halaman menampilkan **banyak data** yang perlu dicari atau difilter?   | `list-page`        |
| 2   | Apakah pengguna **mengisi atau mengubah data** lewat form yang cukup panjang? | `form-page`        |
| 3   | Apakah ini **data referensi atau konfigurasi** kecil (alasan, status, tipe)?  | `setting-tab-crud` |
| 4   | Apakah pengguna **memproses banyak data sekaligus**?                          | `batch-action`     |
| 5   | Semua masih belum jelas, desain belum ada, atau API belum siap?               | `coming-soon`      |

## Kombinasi

Satu fitur sering memakai lebih dari satu pattern. Tulis pattern utama di meta spec dan sebutkan pattern pendukung.

| Contoh fitur nyata               | Pattern utama      | Pendukung            |
| -------------------------------- | ------------------ | -------------------- |
| Invoice (list + add/edit/draft)  | `list-page`        | `form-page`          |
| FOC Request (list + approval)    | `list-page`        | `batch-action`       |
| Setting General (reason, status) | `setting-tab-crud` | -                    |
| Batch Invoice Generator (awal)   | `coming-soon`      | nanti `batch-action` |

Jika fitur memakai `list-page` + `form-page` dengan 2 halaman atau lebih, fitur itu termasuk **fitur besar** (lihat `.claude/skills/sdd/references/principles.md` bagian 5).
