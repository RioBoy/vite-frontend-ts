# Form

## Pola

1. Default payload di `param/`, tipe payload di `type/`.
2. State form: `useState(cloneDeep(defaultPayload))`.
3. Handler ubah field: `useNestedFormHook(formRequest, setFormRequest)`.
4. Bungkus input dengan `FormWrap` (submit) dan `WrapFormContext` (value + change). Komponen `Form*` membaca value dari context berdasarkan prop `name`, jadi tidak perlu `value`/`onChange` per input.
    - `WrapFormContext` tetap wajib walaupun semua input memakai `isUseHook={false}`: `FormUploadFile` dan `FormInputDatePicker` selalu memanggil `useHookContextForm`, yang melempar error jika tidak ada provider. Jangan menghapus wrapper ini dengan alasan "tidak terpakai".

```tsx
// param/exampleFeature.param.ts
export const exampleFeaturePayload: ExampleFeaturePayload = {
    name: '',
    companyOfficeId: '',
    description: '',
}

// di komponen
const [isLoading, setIsLoading] = useState<boolean>(false)
const [formRequest, setFormRequest] = useState(cloneDeep(exampleFeaturePayload))
const nestedForm = useNestedFormHook(formRequest, setFormRequest)

const _handleSubmit = () => {
    setIsLoading(true)

    apiExampleFeature
        .add<ExampleFeaturePayload>(formRequest)
        .then((resData) => {
            setIsLoading(false)

            if (isSuccess(resData)) {
                setFormRequest(cloneDeep(exampleFeaturePayload))
            }
        })
}

return (
    <FormWrap actions={{ handleSubmit: _handleSubmit }}>
        <WrapFormContext
            formRequest={formRequest}
            actions={{ change: nestedForm._handleChange }}>
            <div className="row">
                <div className="md:col-6">
                    <FormInput
                        label="Name"
                        name="name"
                        placeholder="e.g. John"
                        required
                    />
                </div>
                <div className="md:col-6">
                    <SelectOptionBranchOffice
                        label="Branch Office"
                        name="companyOfficeId"
                        isUseHook
                    />
                </div>
                <div className="md:col-12">
                    <FormTextArea label="Description" name="description" />
                </div>
            </div>

            <BtnPrimary type="submit" className="btn-sm" isLoading={isLoading}>
                Save
            </BtnPrimary>
        </WrapFormContext>
    </FormWrap>
)
```

`useNestedFormHook` juga menyediakan:

-   `_handleChangeWithParent(name, value, parent)` untuk field nested (`formRequest[parent][name]`)
-   `_handleArrToggle(index, parent, newData)`: hapus item (`index > -1`) atau tambah item (`index = -1`)
-   `_handleArrAddMulti`, `_handleArrChange`, `_handleArrChangeWithParent`, `_handleReset`

## Form edit

-   Form sederhana (field langsung dari detail ke form request): pakai `useDetailFormRequestHook` (lihat [api-state-data-flow.md](api-state-data-flow.md) bagian Hook Global Lain).
-   Form dengan inisialisasi kompleks (item, container, data turunan yang dibangun dari detail): container mengambil detail dengan `useDataDetailHook`, lalu **baru merender form setelah detail tersedia**. Hook form menerima detail lewat props dan menginisialisasi state di `useEffect`. Dengan begitu, nilai yang bergantung pada detail sudah benar sejak mount.

```tsx
// container/ExampleFeatureEdit.container.tsx
const { uuid } = useParams()

const { __detail, __isLoading } =
    useDataDetailHook<ExampleFeatureDetailResponse>({
        urlAPI: () => apiExampleFeature.detail(uuid),
    })

return __isLoading || isEmpty(__detail) ? (
    <LoadingNotAvailable isLoading={__isLoading} />
) : (
    <ExampleFeatureMainForm
        isEdit
        detail={__detail}
        actions={{ handleBackToList: _handleBackToList }}
    />
)

// hook/useExampleFeatureForm.hook.ts
useEffect(() => {
    if (isEdit && !isEmpty(detail)) {
        _handleInitializeEdit()
    }
}, [detail?.uuid, isEdit])
```

Satu form dipakai untuk add dan edit; bedakan perilakunya dengan prop `isEdit`.

## Input dengan data dari API

-   Dropdown data referensi: `common/dataForm/SelectOption<Nama>` (data dari store). Kalau belum ada, buat sesuai bagian "Membuat `SelectOption<Nama>`" di bawah.
-   Dropdown yang datanya dikelola di halaman yang sama dan harus langsung berubah (mis. tab lain di halaman setting menambah/mengubah/menghapus data itu): `SelectOption` dengan list dari `WrapBuildContext` halaman, bukan store (store hanya mengambil data sekali). Tipe opsi `<Nama>Option = { value, label }` di `type/` fitur. Lihat [composition.md](composition.md) §5 no. 9.
-   Dropdown tanpa store yang pemilihannya mengisi lebih dari satu key (mis. `reasonId` + `reasonNote`): `SelectOption` langsung di pemanggil, data dari `useDataListHook` pemanggil, handler sendiri. Lihat [composition.md](composition.md) §5 no. 9.
-   Pencarian async: `common/dataForm/Search<Nama>` (pola `SearchEmployee.tsx`).
-   Tree select: `common/dataForm/SelectTreeOption<Nama>` (pola `SelectTreeOptionBranchOffice.tsx`).
-   Upload file: `FormUploadFile` (satu input) atau `FormUploadFileWithActionPreview.logic` (banyak file + deskripsi), dengan state dari `useUploadFileFormRequestHook`.

## Membuat `SelectOption<Nama>` (`common/dataForm/`)

Dropdown data referensi yang dipakai ulang (filter `AdvanceSearch`, form add/edit) dibuat sebagai komponen di `common/dataForm/`, dengan data dari store Zustand. Komponen ini menulis ke form context (`isUseHook`) atau ke `actions.onChange`.

Langkah:

1. Store `store/use<Nama>.store.ts` untuk API service project sendiri, atau `store/<service>/use<Nama>.store.ts` untuk API service lain (pola `useBranchOffice.store.ts`). Jangan memanggil API langsung di komponen.
2. Tipe di `common/dataForm/type/dataForm.type.ts`:

    ```ts
    // Select Option -> <Nama>
    export type SelectOption<Nama>Props = BaseSelectOptionWithHookProps

    export type Selected<Nama> = {
        value: number
        label: string
    }
    ```

    Jika butuh prop tambahan, ubah menjadi `interface SelectOption<Nama>Props extends BaseSelectOptionWithHookProps { ... }`.

3. Komponen `common/dataForm/SelectOption<Nama>.tsx`:

```tsx
import { FC, useEffect, useId, useState } from 'react'
import { isArray, isEmpty } from 'lodash'
import SelectOption from '@/component/form/SelectOption'
import { useHookContextForm } from '@/context/Form.context'
import useComponentInputConfigHook from '@/hook/base/useComponentInputConfig.hook'
import use<Nama>Store from '@/store/use<Nama>.store' // atau '@/store/<service>/use<Nama>.store'
import { Selected<Nama>, SelectOption<Nama>Props } from './type/dataForm.type'

const SelectOption<Nama>: FC<SelectOption<Nama>Props> = (props) => {
    const uniqueId = useId()
    const ctx = useHookContextForm()

    const { __list } = use<Nama>Store({ isFormatList: false })

    const _configList = (): Selected<Nama>[] => {
        return __list.map((vm) => ({
            value: vm.id,
            label: vm.name,
        }))
    }

    const {
        id = 'select-<nama-kebab>' + uniqueId,
        className = '',
        label = '',
        nameOfChange = '',
        placeholder = 'Select <Nama>',

        isUseHook = false,

        required = false,
        disabled = false,
        isMulti = false,

        actions = {
            onChange: () => {},
        },

        others = {},
    } = props

    const myId =
        id || 'select-option-<nama-kebab>-' + (props.name || '') + uniqueId

    const { dataValue } = useComponentInputConfigHook(
        ctx,
        props?.actions?.onChange || null,
        props.name,
        props.value,
    )

    const [selectedData, setSelectedData] = useState<Selected<Nama>[]>([])

    const _handleSelectData = (
        data: Selected<Nama> | Selected<Nama>[] | null,
    ) => {
        const value = isMulti
            ? ((data as Selected<Nama>[]) || []).map((vm) => vm.value)
            : (data as Selected<Nama> | null)?.value || ''

        if (!isEmpty(ctx.__value) && isUseHook) {
            if (nameOfChange) {
                ctx.__actions[nameOfChange](props.name, value, data)
            } else {
                ctx.__handleChange(props.name, value)
            }
        } else {
            actions.onChange?.(props.name, value, data)
        }
    }

    useEffect(() => {
        const findData = _configList().filter((vm) =>
            isArray(dataValue)
                ? dataValue.includes(vm.value)
                : vm.value === dataValue,
        )

        setSelectedData(findData)
    }, [dataValue, __list])

    return (
        <SelectOption
            className={className}
            label={label}
            id={myId}
            name={props.name || ''}
            value={selectedData}
            onChange={(data) => _handleSelectData(data)}
            options={_configList()}
            placeholder={placeholder}
            isClearable
            isMulti={isMulti}
            required={required}
            disabled={disabled}
            others={others}
        />
    )
}

export default SelectOption<Nama>
```

Aturan:

-   Nama file dan komponen `SelectOption<Nama>`, satu komponen per sumber data. Tipe props `SelectOption<Nama>Props` dan tipe opsi `Selected<Nama>` di `common/dataForm/type/dataForm.type.ts`.
-   Data diambil dari store dengan `isFormatList: false`, lalu dipetakan ke `{ value, label }` di `_configList()`. Pemetaan ada di komponen, bukan di config store.
-   ID dan name: default `id = 'select-<nama-kebab>' + uniqueId` di destructuring, lalu `myId = id || 'select-option-<nama-kebab>-' + (props.name || '') + uniqueId` sebagai cadangan (`props.name || ''` supaya id tidak berisi teks `undefined` jika `name` tidak diisi) jika pemanggil mengoper `id` kosong (`''`). `<SelectOption>` menerima `id={myId}` dan `name={props.name || ''}`. `name` tidak di-destructure; selalu baca lewat `props.name` (variabel `name` tanpa destructuring akan terbaca sebagai global `window.name`). Teks `<nama-kebab>` harus sesuai nama komponen, jangan sisa salinan komponen lain.
-   `placeholder` default diisi teks yang bermakna (mis. `'Select <Nama>'`, atau `'All <Nama>'` untuk filter).
-   Nilai yang dikirim: single → `value` atau `''` saat dikosongkan; multi → array `value` (`[]` saat dikosongkan). `isMulti` wajib diteruskan ke `<SelectOption>`.
-   Urutan tulis nilai: `isUseHook` dan form context tidak kosong → `ctx.__actions[nameOfChange]` (jika diisi) atau `ctx.__handleChange`; selain itu → `actions.onChange(name, value, data)`.
-   Opsi terpilih dihitung ulang di `useEffect` dengan dependency `[dataValue, __list]`, supaya label tetap tampil setelah store selesai dimuat. Warning `exhaustive-deps` dibiarkan.
-   `__list` dari store wajib berupa referensi stabil (array yang tersimpan di state store). Jika `__list` berupa array baru setiap render (mis. hasil `filter` di hook store), `useEffect` jalan terus dan `setSelectedData` memicu loop `Maximum update depth exceeded`.
-   Jangan memakai `useCallback`, `useMemo`, atau `memo` (lihat [coding-standard.md](coding-standard.md) bagian TypeScript dan Lint). `_configList()` tetap fungsi biasa dan **tidak** dimasukkan ke dependency `useEffect`.
-   Jika pilihan harus disaring (mis. status per grup), kirim filternya ke store sebagai config, lalu store mengambilnya dari backend per key (lihat [api-state-data-flow.md](api-state-data-flow.md) bagian "Store dengan filter dari backend"). Contoh: prop `groupId` di `SelectOption<Nama>` diteruskan ke `use<Nama>Store({ groupId })`.
-   `isClearable` selalu aktif.
-   Fitur khusus (mis. `isOnlyChoose` + `branchIds`, `valueKey`) hanya ditambahkan jika dibutuhkan, mengikuti `SelectOptionBranchOffice.tsx`. Bagian multi `SelectOptionBranchOffice` (mengirim `data?.[valueKey]` dari array) jangan disalin.
-   Daftarkan komponen baru di [catalog.md](catalog.md) bagian 2 dan di daftar `dataForm/` [folder-structure.md](folder-structure.md).
