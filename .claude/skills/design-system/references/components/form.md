<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/components/form.md. Jangan edit manual. -->

# Form

Komponen untuk mengisi data: input teks, angka, tanggal, pilihan, upload file, editor teks, dan baris form. Input yang datanya diambil dari API (`SelectOption<Nama>`, `Search<Nama>`) ada di [data-form](data-form.md).

## Cara Kerja Form

Sebagian besar komponen `Form*` tidak perlu diberi `value` dan `onChange` satu per satu. Komponen membaca nilai dari **form context** berdasarkan prop `name`, sehingga satu form cukup punya satu state dan satu handler.

```tsx
const [formRequest, setFormRequest] = useState(cloneDeep(examplePayload))
const nestedForm = useNestedFormHook(formRequest, setFormRequest)

<FormWrap actions={{ handleSubmit: _handleSubmit }}>
    <WrapFormContext
        formRequest={formRequest}
        actions={{ change: nestedForm._handleChange }}>
        <FormInput name="name" label="Name" required />
        <FormTextArea name="description" label="Description" />
    </WrapFormContext>
</FormWrap>
```

-   Komponen yang memakai context **wajib** berada di dalam `WrapFormContext`; di luar wrapper akan error.
-   Jika `actions.onChange` diisi, komponen menjadi _controlled_: nilai dari prop `value`, perubahan lewat callback. Dipakai jika satu input perlu perlakuan khusus.
-   Kolom "Context" di tabel setiap komponen menunjukkan apakah komponen membaca form context.

**Memilih komponen pilihan:**

| Kebutuhan                                         | Pakai                                             |
| ------------------------------------------------- | ------------------------------------------------- |
| Daftar statis kecil yang ditulis di kode          | `FormSelectOption`                                |
| Opsi dihitung dari data yang sudah ada di halaman | `SelectOption`                                    |
| Data referensi dari API                           | `SelectOption<Nama>` di [data-form](data-form.md) |
| Data besar yang harus dicari                      | `Search<Nama>` di [data-form](data-form.md)       |
| Pilihan berhierarki atau "check all"              | `SelectTreeOption`                                |
| Satu pilihan dari 2–4 opsi yang terlihat semua    | `FormRadioButtonMulti`                            |
| Beberapa pilihan dari daftar pendek               | `FormCheckboxMulti`                               |

## Input Teks dan Angka

### `FormInput`

| File                           | Status | Tingkat | Context |
| ------------------------------ | ------ | ------- | ------- |
| `component/form/FormInput.tsx` | aktif  | A       | Ya      |

Kolom isian satu baris untuk teks, email, angka, atau URL. Komponen form yang paling sering dipakai.

**Pakai jika:** isian pendek satu baris.
**Jangan pakai jika:** teks panjang (pakai `FormTextArea`), uang (`FormInputCurrency`), kata sandi (`FormInputPassword`), atau tanggal (`FormInputDatePicker`).

**Prop penting:** `name` (wajib), `label`, `type`, `placeholder`, `required`, `isNumberOnly`, `disabled`

```tsx
<FormInput
    name="email"
    label="Email"
    type="email"
    placeholder="e.g. name@mail.com"
    required
/>
```

### `FormInputCurrency`

| File                                   | Status | Tingkat | Context |
| -------------------------------------- | ------ | ------- | ------- |
| `component/form/FormInputCurrency.tsx` | aktif  | A       | Ya      |

Isian nominal uang dengan pemisah ribuan dan awalan mata uang.

**Pakai jika:** harga, tagihan, atau nominal lain.
**Jangan pakai jika:** angka biasa tanpa format uang (pakai `FormInput` dengan `isNumberOnly`).

**Prop penting:** `name`, `label`, `prefix` (default `Rp `), `isAllowNegative`, `nameOfChange`

Catatan: perubahan nilai lewat fungsi context bernama `nameOfChange` (default `change`), bukan `onChange`.

```tsx
<FormInputCurrency name="amount" label="Amount" />
```

### `FormInputPassword`

| File                                   | Status | Tingkat | Context |
| -------------------------------------- | ------ | ------- | ------- |
| `component/form/FormInputPassword.tsx` | aktif  | A       | Ya      |

Isian kata sandi dengan tombol tampil/sembunyikan. Dibangun di atas `FormInput`, jadi **wajib** berada di dalam `WrapFormContext`, termasuk saat `actions.onChange` diisi.

**Pakai jika:** login atau ganti kata sandi.

**Prop penting:** `name`, `label`, `required`, `readOnly`

```tsx
<WrapFormContext
    formRequest={formRequest}
    actions={{ change: nestedForm._handleChange }}>
    <FormInputPassword name="password" label="Password" required />
</WrapFormContext>
```

### `FormTextArea`

| File                              | Status | Tingkat | Context |
| --------------------------------- | ------ | ------- | ------- |
| `component/form/FormTextArea.tsx` | aktif  | A       | Ya      |

Isian teks beberapa baris tanpa format.

**Pakai jika:** catatan, deskripsi, alasan.
**Jangan pakai jika:** teks butuh format (tebal, list, tautan); pakai `TextEditor`.

**Prop penting:** `name` (wajib), `label`, `rows`, `placeholder`

```tsx
<FormTextArea name="description" label="Description" rows={4} />
```

### `TextEditor`

| File                            | Status | Tingkat | Context |
| ------------------------------- | ------ | ------- | ------- |
| `component/form/TextEditor.tsx` | aktif  | A       | Tidak   |

Editor teks berformat (Quill): tebal, miring, list, tautan.

**Pakai jika:** konten yang perlu format, mis. isi pengumuman atau template pesan.
**Jangan pakai jika:** teks biasa (pakai `FormTextArea`).

**Prop penting:** `value`, `onChange(content)` (wajib), `label`, `placeholder`, `readOnly`

```tsx
<TextEditor
    label="Content"
    value={formRequest.content}
    onChange={(content) => _handleChange('content', content)}
/>
```

## Tanggal dan Waktu

### `FormInputDatePicker`

| File                                     | Status | Tingkat | Context |
| ---------------------------------------- | ------ | ------- | ------- |
| `component/form/FormInputDatePicker.tsx` | aktif  | A       | Ya      |

Pilih satu tanggal dari kalender. Format default `dd/mm/yyyy`.

**Pakai jika:** satu tanggal (tanggal lahir, jatuh tempo).
**Jangan pakai jika:** rentang tanggal (pakai `FormInputDateRangePicker`).

**Prop penting:** `name`, `label`, `format`, `clearButton`, `config`

```tsx
<FormInputDatePicker name="dueDate" label="Due Date" />
```

### `FormInputDateRangePicker`

| File                                          | Status | Tingkat | Context |
| --------------------------------------------- | ------ | ------- | ------- |
| `component/form/FormInputDateRangePicker.tsx` | aktif  | A       | Ya      |

Pilih rentang tanggal (dari–sampai) dalam satu kontrol.

**Pakai jika:** filter atau isian periode.

**Prop penting:** `startName` (default `fromDate`), `endName` (default `toDate`), `value`, `disabledStartDate`, `disabledEndDate`

```tsx
<FormInputDateRangePicker startName="fromDate" endName="toDate" />
```

### `FormInputTimePicker`

| File                                     | Status | Tingkat | Context |
| ---------------------------------------- | ------ | ------- | ------- |
| `component/form/FormInputTimePicker.tsx` | aktif  | A       | Ya      |

Pilih satu jam (flatpickr). Format default `H:i`.

**Pakai jika:** jam operasional, jadwal.

**Prop penting:** `isTimeRange` (wajib, isi `false`), `format`, `config`, `actions.onChange`

> **Catatan `isTimeRange`:** walaupun namanya begitu, `isTimeRange={true}` **tidak** memilih rentang jam. Nilainya tetap satu jam; yang berubah hanya tampilan: komponen merender input polos tanpa label, `form-group`, dan wrapper `.wp-custom-timepicker`, sehingga prop `label` diabaikan. Tidak ada projek GX ONE yang memakainya. Untuk jam mulai dan selesai, pakai dua `FormInputTimePicker` dengan `isTimeRange={false}` berdampingan.

```tsx
<FormInputTimePicker name="openHour" label="Open Hour" isTimeRange={false} />
```

## Pilihan

### `FormSelectOption`

| File                                  | Status | Tingkat | Context |
| ------------------------------------- | ------ | ------- | ------- |
| `component/form/FormSelectOption.tsx` | aktif  | A       | Ya      |

Dropdown bawaan browser (`<select>`) dengan opsi yang ditulis di kode.

**Pakai jika:** daftar statis kecil (jumlah per halaman, tanggal 1–28).
**Jangan pakai jika:** opsi dari API (pakai `SelectOption<Nama>`) atau perlu pencarian (`SelectOption`).

**Prop penting:** `name` (wajib), `label`, `children` (`<option>`, wajib)

```tsx
<FormSelectOption name="limit" label="Limit">
    <option value="10">10</option>
    <option value="25">25</option>
</FormSelectOption>
```

### `SelectOption`

| File                              | Status | Tingkat | Context |
| --------------------------------- | ------ | ------- | ------- |
| `component/form/SelectOption.tsx` | aktif  | A       | Tidak   |

Dropdown dengan pencarian, pilihan ganda, dan opsi baru (react-select). Menjadi dasar `SelectOption<Nama>`.

**Pakai jika:** opsi dihitung di tempat dari data yang sudah ada di halaman.
**Jangan pakai jika:** data referensi dari API yang dipakai ulang; pakai atau buat `SelectOption<Nama>` di [data-form](data-form.md), jangan menulis dropdown baru untuk data yang sama.

**Prop penting:** `options`, `value`, `onChange`, `isMulti`, `isClearable`, `isCreatable`

```tsx
<SelectOption
    options={statusOptions}
    value={selected}
    onChange={_handleChooseStatus}
    isClearable
/>
```

### `SelectTreeOption`

| File                                  | Status | Tingkat | Context |
| ------------------------------------- | ------ | ------- | ------- |
| `component/form/SelectTreeOption.tsx` | aktif  | A       | Tidak   |

Dropdown berhierarki dengan checkbox (antd TreeSelect). Menjadi dasar `SelectTreeOption<Nama>`.

**Pakai jika:** pilihan bertingkat atau perlu "check all", mis. cabang dan sub-cabang.

**Prop penting:** `options`, `dataValue`, `dataValues`, `treeCheckable`, `handleChoose`, `placeholder`

```tsx
<SelectTreeOption
    options={treeOptions}
    dataValues={selectedIds}
    treeCheckable
    handleChoose={_handleChoose}
/>
```

### `FormRadioButton`

| File                                 | Status | Tingkat | Context |
| ------------------------------------ | ------ | ------- | ------- |
| `component/form/FormRadioButton.tsx` | aktif  | A       | Ya      |

Satu tombol radio. Biasanya tidak dipakai langsung; dipakai lewat `FormRadioButtonMulti`.

**Prop penting:** `name` (wajib), `defaultValue`, `aliasName`, `nameOfChange`

### `FormRadioButtonMulti`

| File                                      | Status | Tingkat | Context |
| ----------------------------------------- | ------ | ------- | ------- |
| `component/form/FormRadioButtonMulti.tsx` | aktif  | A       | Ya      |

Sekelompok tombol radio untuk memilih satu dari beberapa opsi yang terlihat semua.

**Pakai jika:** 2–4 opsi, mis. Aktif/Tidak aktif, Ya/Tidak.
**Jangan pakai jika:** opsi lebih dari 4 (pakai dropdown).

**Prop penting:** `name`, `label`, `checkBoxs` (setiap opsi dibuat dengan `objectRadioButton(nilai, label)`), `classNameFormCheck`

Catatan: nilai radio berupa string (`'1'` / `'0'`); ubah ke boolean saat membuat payload.

```tsx
<FormRadioButtonMulti
    name="isActive"
    label="Status"
    checkBoxs={[
        objectRadioButton('1', 'Active'),
        objectRadioButton('0', 'Inactive'),
    ]}
/>
```

### `FormCheckbox`

| File                              | Status | Tingkat | Context |
| --------------------------------- | ------ | ------- | ------- |
| `component/form/FormCheckbox.tsx` | aktif  | A       | Tidak   |

Satu checkbox, termasuk varian bulat.

**Pakai jika:** persetujuan, toggle satu pilihan, atau checkbox per baris tabel untuk aksi massal.

**Prop penting:** `label`, `isDefault`, `isCircle`, `change`

```tsx
<FormCheckbox
    label="Send notification"
    isDefault={formRequest.shouldNotify}
    change={_handleToggleNotify}
/>
```

### `FormCheckboxMulti`

| File                                   | Status | Tingkat | Context |
| -------------------------------------- | ------ | ------- | ------- |
| `component/form/FormCheckboxMulti.tsx` | aktif  | A       | Tidak   |

Sekelompok checkbox untuk memilih beberapa opsi dari daftar pendek.

**Pakai jika:** beberapa pilihan yang perlu terlihat semua, mis. hari kerja.
**Jangan pakai jika:** daftar panjang (pakai `SelectOption` dengan `isMulti`).

**Prop penting:** `value` (array), `actions.change` (wajib), `dataObject`, `keyValue`, `keyLabel`, `withCard`

```tsx
<FormCheckboxMulti
    value={formRequest.days}
    dataObject={dayOptions}
    actions={{ change: _handleChangeDays }}
/>
```

## Nomor Telepon

### `InputPhoneNumber`

| File                                  | Status | Tingkat | Context |
| ------------------------------------- | ------ | ------- | ------- |
| `component/form/InputPhoneNumber.tsx` | aktif  | A       | Tidak   |

Isian nomor telepon dengan pilihan kode negara (react-phone-input-2), versi controlled.

**Pakai jika:** nomor telepon di luar form context.
**Catatan:** belum dipakai di projek mana pun (inventaris 2026-11-29); dipertahankan karena kemungkinan masih dibutuhkan.

**Prop penting:** `label`, `dialCode`, `actions.onChange(value, dialCode)`, `country`

### `FormInputPhoneNumber`

| File                                  | Status | Tingkat | Context |
| ------------------------------------- | ------ | ------- | ------- |
| `component/form/InputPhoneNumber.tsx` | aktif  | A       | Ya      |

Versi `InputPhoneNumber` yang membaca form context. Kode negara disimpan di field terpisah.

**Pakai jika:** nomor telepon di dalam form.

**Prop penting:** `name`, `nameDialCode`, `updateDialCode`, `country`

```tsx
<FormInputPhoneNumber name="phone" nameDialCode="dialCode" country="id" />
```

## Upload File

### `FormUploadFile`

| File                                | Status | Tingkat | Context      |
| ----------------------------------- | ------ | ------- | ------------ |
| `component/form/FormUploadFile.tsx` | aktif  | A       | Ya (default) |

Upload satu atau beberapa file dengan preview gambar atau tampilan dokumen.

**Pakai jika:** satu file (foto, CSV) atau beberapa gambar sederhana.
**Jangan pakai jika:** banyak lampiran yang masing-masing butuh input tambahan; pakai `FormUploadFileWithActionPreviewLogic` di [common](common.md).

**Prop penting:** `name` (wajib), `isMulti`, `accept` (default `image/*`), `maxSize`, `isGeneralFile` (tampilan dokumen), `isPreview`

```tsx
<FormUploadFile name="attachment" accept=".csv" isGeneralFile />
```

## Label dan Baris Form

### `LabelForm`

| File                           | Status | Tingkat | Context |
| ------------------------------ | ------ | ------- | ------- |
| `component/form/LabelForm.tsx` | aktif  | A       | Tidak   |

Label input dengan tanda wajib (`*`). Dipakai di dalam komponen form; jarang dipakai langsung.

**Prop penting:** `label`, `dataId`, `required`

### `RowForm`

| File                         | Status | Tingkat | Context |
| ---------------------------- | ------ | ------- | ------- |
| `component/form/RowForm.tsx` | aktif  | A       | Tidak   |

Baris form horizontal: label di kiri, input di kanan, dengan lebar kolom yang bisa diatur.

**Pakai jika:** form horizontal yang butuh lebar kolom khusus.
**Jangan pakai jika:** lebar standar sudah cukup; pakai `GeneralRowForm`.

**Prop penting:** `label`, `children` (wajib), `isRequired`, `secondLabel`, `classNameColumnLabel`, `classNameColumnChild`

### `GeneralRowForm`

| File                                | Status | Tingkat | Context |
| ----------------------------------- | ------ | ------- | ------- |
| `component/form/GeneralRowForm.tsx` | aktif  | A       | Tidak   |

`RowForm` dengan lebar standar: label 3 kolom, input 9 kolom. Pilihan utama untuk form horizontal.

**Pakai jika:** form satu card dengan label di kiri, mis. form sederhana di halaman terpisah.

**Prop penting:** `label`, `children` (wajib), `isRequired`, `secondLabel`

```tsx
<GeneralRowForm label="Name" isRequired>
    <FormInput name="name" />
</GeneralRowForm>
```
