# Komposisi Halaman

Panduan memilih komponen dan menyusunnya menjadi satu halaman. Dokumen ini menjawab **kapan memakai komponen apa** dan **bagaimana susunan JSX-nya**.

Pembagian dengan dokumen lain:

| Pertanyaan                                                              | Dokumen                                                                                                           |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Komponen apa saja yang ada, statusnya, dan prop penting                 | skill `design-system` (`references/components-index.md`) + [catalog.md](catalog.md) untuk komponen khusus project |
| Tabel memilih wadah dan komponen yang mirip, kerangka halaman           | skill `design-system` (`references/patterns.md`)                                                                  |
| Cara menambah page (path, route, menu, permission)                      | [page.md](page.md)                                                                                                |
| Pertanyaan wajib dan edge case per jenis fitur                          | skill `sdd` (`templates/pattern/`)                                                                                |
| Cara menuliskan pilihan itu di kode: hook, helper, acuan file (di sini) | `composition.md`                                                                                                  |

Aturan menulis dokumen ini:

-   Jangan menyalin daftar prop atau tabel pilihan yang sudah ada di skill; cukup sebut nama komponen dan rujuk bagiannya. Dokumen ini berisi detail kode dan acuan file yang tidak ada di skill.
-   Jangan mengulang pertanyaan atau edge case dari pattern; rujuk nama pattern-nya.
-   Contoh JSX ditulis ringkas (kerangka), bukan file lengkap.

## 1. Memilih Wadah Interaksi

Contoh di bagian ini diambil dari `gxone-fe-customer-management` (customer), `gxone-fe-billing-management` (billing), `gxone-fe-business-management` (business), dan `gxone-fe-workspace-management` (workspace).

### a. Tabel keputusan

Tabel wadah (kebutuhan → modal, off-canvas `50vw`/`80%`/`100%`, halaman terpisah) ada di skill `design-system`, `references/patterns.md` bagian 1. Detail kode dan acuan yang tidak ada di sana:

| Wadah                                      | Detail kode                                                                            | Acuan                                       |
| ------------------------------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------- |
| Modal form (1–4 field)                     | `ModalWithActionFormCRUDLogic` + `externalForm` jika isinya bukan satu input `name`    | -                                           |
| Detail lengkap di `OffCanvasGeneral` `80%` | Data dari `useDataDetailHook` (lihat 3b)                                               | billing `page/invoice/`                     |
| Detail dengan tab/aksi sendiri             | Route `detail(id)` (lihat 3d)                                                          | business `ProductMarketingDetail`           |
| Review sebelum submit                      | `OffCanvasGeneral` + `isUseFooter`, atau `ModalMiddle` preview                         | billing `OffCanvasInvoiceSummary`           |
| Void/cancel tanpa alasan                   | `ConfirmRemoveListLogic` dengan `title`, `message`, `icon` diganti                     | billing `Payment.page.tsx`                  |
| Void/cancel dengan alasan                  | Komponen domain di `common/dataPage/<domain>/`, dibuat oleh project yang membutuhkan   | tidak ada di boilerplate                    |
| Notifikasi sukses / "sedang diproses"      | `ModalMiddle isHideClose` + ikon                                                       | customer `BatchInvoiceGenerator.page.tsx`   |
| Approve/reject banyak data sekaligus       | Checkbox per baris + `FooterSubmit` (jumlah terpilih) → modal konfirmasi → modal hasil | pattern `batch-action`, customer FOCRequest |

Detail biasanya dibuka di off-canvas atau modal dari halaman list. Halaman detail terpisah dipakai jika detail punya beberapa tab atau aksi sendiri.

### b. Menyembunyikan sidebar

| Halaman                                    | Cara                                                                                                              |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| List dengan tabel lebar (banyak kolom)     | `useDataListHook({ isHideSidebar: true })`; opsional, sesuai lebar tabel                                          |
| Detail atau form terpisah yang butuh lebar | `hideSidebar()` saat mount dan `showSidebar()` saat unmount di `useEffect` (`@/helper/base/actionSidebar.helper`) |
| List dengan tabel sempit, form tidak lebar | Sidebar tidak disembunyikan                                                                                       |

```tsx
useEffect(() => {
    hideSidebar()

    return () => showSidebar()
}, [])
```

### c. Judul dan navigasi halaman

| Halaman                                            | Judul                                                                                         |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| List                                               | `title` milik `CardListData`; tombol header (Add New, toggle mode) di `componentAction`       |
| Setting dengan tab                                 | `PageTitle` di `<div className="mb-4">`, lalu `CardNavTab` (lihat [tab.md](tab.md))           |
| Form/edit di halaman terpisah (route sendiri)      | `NavBreadcrumb` (List → Add/Edit), tanpa `PageTitle`                                          |
| Detail di halaman terpisah                         | `NavBreadcrumb` (List → Detail) + `PageTitle` "<Fitur> Detail" dengan tombol Edit/Back (3d)   |
| Form/edit di dalam fitur besar tanpa route sendiri | Tombol Cancel/Submit di `componentAction` milik card form (customer `CustomerEdit.container`) |

### d. Membuka halaman detail dari list

Default: **klik satu baris** membuka halaman detail. Acuan: business `page/productMarketing/ProductMarketing.page.tsx` + `component/TableRowProductMarketing.component.tsx`.

```tsx
const _handleToDetail = (e: MouseEvent<HTMLTableRowElement>, uuid: string) => {
    if (isClickToDetail(e)) {
        navigate(examplePath.detail(uuid), {
            state: { ...objDataSearch(__search) },
        })
    }
}

;<tr
    key={vm.uuid}
    className="cursor-pointer"
    title="Preview Detail"
    onClick={(e) => _handleToDetail(e, vm.uuid)}>
    <td>{/* nama sebagai teks biasa, tanpa link */}</td>
    {/* ... */}
    <td>{/* tombol aksi: Edit, Delete */}</td>
</tr>
```

-   `isClickToDetail(e)` (`@/helper/condition.helper`) mengabaikan klik di dalam `a` atau `button`, termasuk ikon di dalam tombol, sehingga tombol aksi di baris tidak ikut membuka detail.
-   Nama di baris ditulis sebagai teks biasa; tidak perlu `HyperLink` karena seluruh baris sudah bisa diklik.
-   State pencarian list dibawa ke detail (lihat 3d).
-   Alternatif **hanya jika user memilihnya** (tanyakan saat menyusun spec, jangan dipilih sendiri):
    -   Tombol/ikon Detail di kolom aksi (`ButtonTooltipWithActionLogic`, ikon `Eye`), baris tidak bisa diklik.
    -   Item "Detail" di dropdown aksi baris (pola business `TableRowProductVariant.component.tsx`, tombol pemicu dropdown memanggil `e.stopPropagation()`).

## 2. Memilih di Antara Komponen yang Mirip

Tabel memilih di antara komponen yang mirip ada di skill `design-system`, `references/patterns.md` bagian 2; prop komponen di skill dan [catalog.md](catalog.md). Bagian ini berisi tambahan kode dan acuan.

### a. Dropdown dan pilihan

-   `SelectOption` biasa (bukan `SelectOption<Nama>`) hanya jika opsi dihitung di tempat dari data yang sudah ada di halaman, bukan dari API sendiri (customer `FOCRequestAdvanceContentFilter.tsx`).
-   Acuan: `FormSelectOption` customer `BlacklistCustomer.page.tsx` (limit); `SelectOption<Nama>` customer `SelectOptionPriority`, billing `SelectOptionColor`; `Search<Nama>` billing `SearchServiceLocation`, `SearchEmployee`; `SelectTreeOption<Nama>` customer `FOCRequest.page.tsx`.
-   Item terpilih dari `Search<Nama>` yang bisa lebih dari satu ditampilkan sebagai list `AvatarInTable` + `BtnCircleRemove` (customer `SummaryReportEmployeeForm.tsx`).
-   Jika `SelectOption<Nama>` untuk data itu sudah ada, pakai komponen itu. Jangan membuat dropdown baru dengan `SelectOption` biasa + `useDataListHook` lokal untuk data yang sama.

### b. Tampilan list

-   `TableThemeLogic` juga untuk list di tab setting; `TableRowThemeLogic` juga untuk tabel di off-canvas ringkasan.
-   `TableThemeLogic` dan `TableRowThemeLogic` dengan baris dari `children` (mis. `list.map(...)`) **tidak mengirim** prop `tds`. `tds` (`TableData[][]`, isi sel) hanya untuk tabel yang dirender dari `tds` tanpa `children`. List kosong tetap menampilkan `Not Available` (dari `children` kosong), dan hover `TableThemeLogic` aktif jika `tds` atau `children` berisi. Jangan menulis `tds={list}`, `tds={list as any}`, atau `tds={list.map(() => [])}`.
-   Mode card + table: jika pengguna perlu dua tampilan, pakai `useDualModeHook` (lihat [page.md](page.md) bagian 2).
-   `LoadMore` hanya untuk infinite scroll (`isLoadMore: true`); belum ada pemakaian nyata.

### c. Isi sel tabel

| Pakai                          | Jika                                                                                                                                                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TblPointData`                 | Beberapa pasangan label–nilai dalam satu sel                                                                                                                                                                |
| `TblLineFirst`                 | Satu nilai per sel                                                                                                                                                                                          |
| `AvatarInTable`                | Kolom created/updated by (nama + tanggal), lihat catatan di bawah                                                                                                                                           |
| `TextTrueOrFalse`              | Nilai boolean                                                                                                                                                                                               |
| `CardNotes`                    | Teks panjang (catatan, deskripsi)                                                                                                                                                                           |
| `ButtonWithActionCopyLogic`    | ID/kode yang perlu disalin                                                                                                                                                                                  |
| `ButtonTooltipWithActionLogic` | Tombol aksi baris, di dalam `<div className="table-col-action">`                                                                                                                                            |
| `BtnPrimary`                   | Tombol utama di page (Add, Submit); default `className="btn-sm"` supaya tidak terlalu besar. Komponen bersama (`component/`, `common/`) tidak diubah; tanya user dulu jika perlu tombol lebih kecil di sana |
| `BtnCircleRemove`              | Tombol hapus (default untuk ikon hapus), di tabel maupun list item                                                                                                                                          |
| `PreviewFile`                  | File/dokumen yang bisa di-preview langsung dari baris                                                                                                                                                       |

Nilai kosong ditampilkan `'-'`.

Tombol aksi baris dibungkus `<div className="table-col-action">` (style di `asset/theme/theme-config.scss`: bertumpuk di mobile, sejajar rata kanan mulai `md`). Hapus memakai `BtnCircleRemove` sebagai default, bukan `ButtonTooltipWithActionLogic` + ikon `Trash`, dan selalu diletakkan **paling kiri** di antara tombol aksi (acuan billing `SettingGeneralTabReason.tsx`):

```tsx
<div className="table-col-action">
    <BtnCircleRemove actions={{ remove: () => actionsRemove.chooseData(vm) }} />

    <ButtonTooltipWithActionLogic ...>
        <Edit2 variant="Outline" size="16" />
    </ButtonTooltipWithActionLogic>
</div>
```

Aktivitas dan nama orang (user/karyawan) ditampilkan dengan `AvatarInTable`, di tabel maupun di detail. `subTitle` diisi jika ada data pendukung (waktu aksi, nomor karyawan, divisi); jika tidak ada, cukup `title`. Jika data untuk title tidak ada sama sekali, tampilkan `'-'` (pola customer `Representative.home.tsx`, `OffCanvasFOCRequestDetail.tsx`):

```tsx
{
    !isEmpty(vm.salesRepresentative) ? (
        <AvatarInTable
            title={vm.salesRepresentative.name}
            subTitle={vm.salesRepresentative.division?.name}
        />
    ) : (
        '-'
    )
}
```

Kolom yang berasal dari pasangan `<aksi>By` / `<aksi>At` (`APICreatedBy` di `type/resultAPI.type.ts`; paling sering `created` dan `updated`) memakai `AvatarInTable`. Title diisi lewat `objectAvatarTitle` (`config/objectData.config.ts`): nama kosong atau `'-'` → objek kosong, sehingga `AvatarInTable` menampilkan title default "By System". Jika hanya `<aksi>At` yang ada (mis. response punya `updatedAt` tanpa `updatedBy`), tetap pakai avatar: title default "By System" dan `subTitle` waktunya. Jika `<aksi>By` dan `<aksi>At` sama-sama tidak ada, tampilkan `'-'`. Bentuk tampilan lain (mis. teks biasa) hanya jika dipilih user saat menyusun spec (pertanyaan di pattern `list-page` / `setting-tab-crud`). Acuan: billing `SettingGeneralTabReason.tsx`, customer `SettingGeneralTabStatus.tsx`.

```tsx
<AvatarInTable
    {...objectAvatarTitle(vm.createdBy)} // string; jika objek { id, name }: vm.createdBy?.name
    subTitle={vm.createdAt || ''}
    isSmall
/>
```

### d. Status dan badge

| Pakai                                    | Jika                                                                  |
| ---------------------------------------- | --------------------------------------------------------------------- |
| `BadgeYesOrNo` / `BadgeActiveOrInactive` | Nilai boolean dengan teks tetap                                       |
| `BadgeStatus` + `listStyle` dari config  | Warna status statis, ditentukan di frontend (`objectStatusStyle`)     |
| `BadgeStatusGeneral` + `otherStyle`      | Warna dikirim oleh response API (status, prioritas, warna di setting) |

**Pengecualian inline style yang disetujui:** `otherStyle` di `BadgeStatusGeneral` boleh dipakai **hanya** untuk warna dari response API. Warna statis tetap memakai class atau `BadgeStatus` + `listStyle`.

-   Warna dipetakan lewat helper domain `backgroundColorAndColor<Nama>` di `helper/<domain>.helper.ts`, yang mengembalikan `{ backgroundColor, color }` dari response. Acuan: `helper/priority.helper.ts` (`backgroundColorAndColorPriority`) di customer dan billing.
-   Jika field warna kosong, helper memberi warna default netral (`'#f0f0f5'` untuk latar, `'#454560'` untuk teks), sama dengan helper customer. Jangan memakai `'transparent'`.
-   Tidak perlu validasi format warna di frontend. Warna yang salah berarti response BE yang perlu diperbaiki.
-   Jika API hanya mengirim satu string warna (mis. `status.color: '#2E90FA'`), string itu dipakai sebagai latar dan teks memakai `'#fff'`; jika kosong, pakai default netral di atas.

```ts
// helper/priority.helper.ts — API mengirim objek { backgroundColor, color }
export const backgroundColorAndColorPriority = (vm: PriorityItem) => ({
    backgroundColor: vm.priority?.color?.backgroundColor || '#f0f0f5',
    color: vm.priority?.color?.color || '#454560',
})

// helper/status.helper.ts — API mengirim satu string warna
export const backgroundColorAndColorStatus = (color?: string | null) => ({
    backgroundColor: color || '#f0f0f5',
    color: color ? '#fff' : '#454560',
})
```

```tsx
<BadgeStatusGeneral otherStyle={backgroundColorAndColorPriority(vm)}>
    {vm.priority?.name || '-'}
</BadgeStatusGeneral>
```

### e. Konfirmasi dan hapus

| Pakai                    | Jika                                                                    |
| ------------------------ | ----------------------------------------------------------------------- |
| `ConfirmRemoveListLogic` | Hapus/void/cancel yang memanggil API; komponen menutup modalnya sendiri |

`title` dan `message` `ConfirmRemoveListLogic` memakai default komponen. Jangan menggantinya kecuali diminta user, atau setelah dikonfirmasi ke user beserta alasannya.

| `ModalConfirmRemove` | Konfirmasi hapus tanpa API dari komponen (mis. menghapus item dari state form) |
| `ModalConfirm` | Konfirmasi ya/tidak umum (sebelum submit, generate, proses batch) |

### f. Form add/edit

-   Pilih wadah sesuai tabel 1a.
-   Modal/off-canvas CRUD: state dari `useCRUDModalRequestHook` + `useNestedFormHook` (lihat [modal-offcanvas.md](modal-offcanvas.md) bagian 1d).
-   Satu form dipakai untuk add, edit, dan draft; bedakan dengan flag (`isEdit`, `isEditDraft`), bukan komponen terpisah (billing `InvoiceMainForm.tsx`).
-   Section di dalam form memakai `Card`, bukan `CardListData`.
-   Total yang berubah selama mengisi form ditaruh di slot kiri `FooterSubmit`.

### g. File dan preview

| Pakai                                  | Jika                                                     |
| -------------------------------------- | -------------------------------------------------------- |
| `FormUploadFile`                       | Satu file (mis. satu CSV, satu foto)                     |
| `FormUploadFileWithActionPreviewLogic` | Banyak lampiran dengan preview dan input per file        |
| `PreviewFile`                          | Preview file dari storage di dalam sel tabel atau detail |
| `PreviewFileModalLogic`                | Preview satu file (image/PDF) dengan `rc-image`          |
| `PreviewFileModalMultiLogic`           | Galeri beberapa file                                     |

### h. Detail data

| Pakai                                          | Jika                                                          |
| ---------------------------------------------- | ------------------------------------------------------------- |
| `HorizontalLoopDataLogic` + `objectListDetail` | Grid label–nilai di off-canvas detail (paling sering dipakai) |
| `VerticalDataPreview`                          | Section detail singkat di modal atau off-canvas               |
| `TitleOfTab`                                   | Judul antar section di dalam detail (mis. "Activity Log")     |

## 3. Susunan Halaman

Kerangka di bawah hanya menunjukkan urutan komponen. Kode lengkap ada di file acuan yang disebut.

Aturan bersama semua halaman:

-   Modal dan off-canvas milik page dirender di satu `CreatePortalLayout` di akhir page, sejajar dengan konten utama (bukan di dalam card).
-   Komponen yang memiliki modalnya sendiri (container tab, section di dalam off-canvas) merender `CreatePortalLayout` sendiri di akhir komponen itu, mis. customer `GenerateBillingStatementSection.tsx`.
-   Lebar off-canvas dan cara menyembunyikan sidebar mengikuti bagian 1.

### a. Halaman list

Pattern `list-page`. Kerangka: skill `design-system`, `references/patterns.md` 3a. Acuan: `page/example/test/ExampleTest.page.tsx` dan [page.md](page.md) bagian 2.

```tsx
<>
    <CardListData
        title="Invoice"
        componentAction={
            <BtnPrimary className="btn-sm" handle={_handleToAdd}>
                Add New
            </BtnPrimary>
        }>
        <AdvanceSearch formRequest={__search} ... />
        <InvoiceTable list={__list} isLoading={__isLoading} actions={...} />
        {isShowPagination(__isLoading, __list, __pagination) ? <Pagination ... /> : null}
    </CardListData>

    <CreatePortalLayout>{/* modal & off-canvas */}</CreatePortalLayout>
</>
```

-   Data dari `useDataListHook({ urlAPI, advancedSearch })`; tambahkan `isHideSidebar: true` jika tabel lebar (bagian 1b).
-   Tabel dengan baris panjang dipisah ke komponen `component/<Fitur>Table.tsx`; tabel pendek boleh ditulis langsung di page.
-   Jika ada dua mode tampilan, tombol toggle ditaruh di `componentAction` bersama tombol Add.

### b. Halaman list dengan detail off-canvas

Pattern `list-page`. Acuan: billing `page/invoice/Invoice.page.tsx` + `component/OffCanvasInvoiceDetail.tsx`.

Alur: tombol Detail di baris → `useChooseDataHook` menyimpan baris lalu membuka off-canvas → `useDataDetailHook` mengambil detail berdasarkan baris terpilih.

```tsx
const { __data: dataDetail, __actions: actionsDetail } =
    useChooseDataHook<InvoiceResponse>({
        actions: {
            nextStep: () => actionOffCanvas(OCInvoiceDetail, false),
        },
    })

const { __detail, __isLoading: isLoadingDetail } =
    useDataDetailHook<InvoiceDetailResponse>({
        isUseOld: false,
        isCallAPI: !isNull(dataDetail),
        triggerBy: dataDetail?.uuid,
        urlAPI: () => apiInvoice.detail(dataDetail?.uuid),
    })
```

```
CreatePortalLayout
└── OffCanvasGeneral (width="80%", isCloseAnywhere, closeAction = kosongkan data terpilih)
    ├── LoadingNotAvailable (saat loading / detail kosong)
    └── isi detail
        ├── HorizontalLoopDataLogic + objectListDetail
        ├── TitleOfTab ("Activity Log", dst.)
        └── section lain (tabel item, file)
```

-   Detail diambil dari API detail. Data dari baris list hanya dipakai jika spec menyatakan endpoint detail tidak ada.
-   Section detail yang panjang dipisah ke komponen `component/<Nama>Section.tsx`.

### c. Halaman form add/edit

Pattern `form-page`. Ada dua bentuk:

**Form panjang (banyak section, perhitungan, draft).** Acuan: billing `page/invoice/` (`InvoiceAdd.page.tsx`, `InvoiceEdit.page.tsx`, `container/InvoiceMainForm.tsx`).

```
page/<fitur>/
├── <Fitur>Add.page.tsx          # NavBreadcrumb + MainForm
├── <Fitur>Edit.page.tsx         # NavBreadcrumb + ambil detail + MainForm isEdit
├── container/<Fitur>MainForm.tsx
├── component/section/           # satu Card per section
├── hook/use<Fitur>Form.hook.ts  # state, handler, submit
├── hook/use<Fitur>Summary.hook.ts  # perhitungan (jika ada)
└── param/<fitur>.param.ts       # default + mapper (form ↔ payload, detail → form)
```

```tsx
// <Fitur>Edit.page.tsx
<>
    <NavBreadcrumb
        navs={[
            { name: 'Invoice', actions: { url: invoicePath.main, state: {} } },
            { name: 'Edit' },
        ]}
    />

    {__isLoading || isEmpty(__detail) ? (
        <LoadingNotAvailable isLoading={__isLoading} />
    ) : (
        <InvoiceMainForm
            isEdit
            detail={__detail}
            actions={{ handleBackToList: _handleBackToMain }}
        />
    )}
</>
```

```
<Fitur>MainForm (hideSidebar/showSidebar jika lebar, lihat 1b)
├── FormWrap (handleSubmit = buka review atau submit)
│   ├── WrapFormContext
│   │   └── .row
│   │       ├── .md:col-5  section pendukung (sticky)
│   │       └── .md:col-7 .wrap-card-space  section utama (Card)
│   └── FooterSubmit (contentColumnLeft = total, customContentRight = Cancel / Draft / Submit)
└── CreatePortalLayout
    └── OffCanvasGeneral ringkasan sebelum submit (isUseFooter)
```

-   Add dan edit memakai satu `MainForm`; draft memakai flag yang sama (`isEditDraft`), bukan form baru.
-   Halaman edit baru merender form setelah detail tersedia (lihat [form.md](form.md) bagian Form edit).
-   Pembagian kolom (`md:col-5` / `md:col-7`) hanya jika ada section pendukung; form satu kolom cukup `.wrap-card-space` berisi `Card`.

**Form sederhana (satu card).** Acuan: customer `page/batch-invoice-generator/BatchInvoiceGenerator.page.tsx`.

```
FormWrap
├── WrapFormContext
│   └── Card (title)
│       └── GeneralRowForm per field
└── FooterSubmit
CreatePortalLayout
└── ModalConfirm (sebelum submit) / ModalMiddle notifikasi hasil
```

### d. Halaman detail

Dipakai jika detail punya beberapa tab atau aksi sendiri (bagian 1a); detail biasa tetap di off-canvas (3b) atau modal. Acuan: business `page/productMarketing/ProductMarketingDetail.page.tsx`.

```
<Fitur>Detail.page
├── NavBreadcrumb (List → Detail, state pencarian list dibawa)
├── .row.align-items-center.justify-content-between.mb-4
│   ├── .md:col          PageTitle "<Fitur> Detail"
│   └── .col-12.md:col-auto  [aksi khusus] · Edit · Back
├── LoadingNotAvailable (saat loading / detail kosong)  |  .wrap-card-space
│                                                          ├── Card  info utama (judul, badge, HorizontalLoopDataLogic + objectListDetail)
│                                                          └── CardNavTab (opsional, tidak dibungkus card lain)
└── CreatePortalLayout
```

```tsx
const pageStateDataSearch = { ...useLocationStateHook() }

const _handleBackToHome = () =>
    navigate(productPath.marketing.main, { state: { ...pageStateDataSearch } })

const _handleToEdit = () =>
    navigate(productPath.marketing.edit(uuid), {
        state: { ...pageStateDataSearch, urlToBack: productPath.marketing.detail(uuid) },
    })

<>
    <NavBreadcrumb
        navs={[
            { name: 'Product Marketing', actions: { url: productPath.marketing.main, state: { ...pageStateDataSearch } } },
            { name: 'Detail' },
        ]}
    />

    <div className="row align-items-center justify-content-between mb-4">
        <div className="md:col mb-3 md:mb-0">
            <PageTitle title="Product Marketing Detail" />
        </div>
        <div className="col-12 md:col-auto md:d-flex md:align-items-center">
            {!isEmpty(__detail) && permissionUpdate ? (
                <BtnInfo className="me-3 mb-3 lg:mb-0" isOutline disabled={__isLoading} handle={_handleToEdit}>
                    Edit
                </BtnInfo>
            ) : null}
            <BtnInfo className="mb-3 lg:mb-0" isOutline disabled={__isLoading} handle={_handleBackToHome}>
                Back
            </BtnInfo>
        </div>
    </div>

    {__isLoading || isEmpty(__detail) ? (
        <LoadingNotAvailable isLoading={__isLoading} className="mb-4" />
    ) : (
        <div className="wrap-card-space">
            <Card>{/* info utama */}</Card>
            <CardNavTab tabs={[...]} tabContents={[...]} />
        </div>
    )}
</>
```

-   Tombol header hanya **Edit** dan **Back**, dengan Back paling akhir. Aksi khusus fitur (mis. Activation, Test Blueprint di business) boleh ditambah sebelum Edit.
-   **Delete tidak ada di halaman detail.** Hapus tetap dari list (`ConfirmRemoveListLogic`), supaya tidak perlu alur pindah halaman setelah data terhapus.
-   Edit mengikuti wadah di 1a: form panjang pindah ke halaman edit dengan state `urlToBack`; form kecil dibuka di modal dari halaman detail.
-   Back dan breadcrumb membawa state pencarian list (`useLocationStateHook`), sehingga filter list tidak ter-reset. Halaman list mengirim state yang sama saat navigate ke detail (klik baris, bagian 1d) dan memakai `isUsePrevState` di `AdvanceSearch`.
-   List di dalam halaman detail (mis. list per tab dengan `useDataListHook`) **wajib** memakai `paramRestoreState` sendiri (konstanta `RESTORE_STATE_<FITUR>_<TAB>` di `config/<fitur>.config.ts`). Tanpa itu, hook membaca state pencarian list induk (key `RESTORE_STATE`) yang dibawa ke detail dan memakainya sebagai pengganti `advancedSearch`, sehingga filter tab (mis. `systemId` dari detail) hilang dari request. Contoh: workspace `SystemDetailTabApp.tsx`.

    ```ts
    useDataListHook({
        urlAPI: apiExampleItem.list,
        advancedSearch: {
            ...cloneDeep(exampleItemSearch),
            exampleId: __detail.id,
        },
        paramRestoreState: RESTORE_STATE_EXAMPLE_ITEM,
    })
    ```

-   Sembunyikan sidebar hanya jika konten detail lebar (bagian 1b).

### e. Halaman dengan tab

Pattern `setting-tab-crud`. Susunan lengkap ada di [tab.md](tab.md).

```
<Halaman>.page
├── div.mb-4 > PageTitle
└── CardNavTab
    └── container/<Halaman>Tab<Nama> (per tab)
        ├── header row: h5 + BtnPrimary "Add New"
        ├── AdvanceSearch (jika ada filter)
        ├── TableThemeLogic
        └── CreatePortalLayout
            ├── ModalWithActionFormCRUDLogic
            └── ConfirmRemoveListLogic
```

-   Setiap tab punya `useDataListHook` sendiri.
-   Jika beberapa tab memakai data yang sama, angkat data itu ke page dan bagikan lewat `WrapBuildContext` / `useBuildContext` (billing `page/setting/invoice/SettingInvoice.page.tsx`, customer `page/setting/blocking/SettingBlocking.page.tsx`).

### f. Fitur besar (container per tab/menu)

Struktur folder dan alur render ada di [folder-structure.md](folder-structure.md) bagian "Fitur besar". Acuan: customer `page/customer/Customer.page.tsx`.

```
<Fitur>.page
└── WrapBuildContext (data bersama: detail, reload); context khusus hanya untuk kasus kompleks setelah konfirmasi user
    └── .row
        ├── navigasi (menu / tools)
        ├── konten utama → container/<Tab>.container → component/<tab>/*
        └── panel samping (opsional)
```

-   Sub-halaman di dalam fitur besar boleh dipilih lewat URL search param, bukan route baru (customer `CustomerMainContent.tsx`).
-   Form/edit di dalam fitur besar tanpa route sendiri: tombol Cancel/Submit di `componentAction` milik card form (bagian 1c, customer `CustomerEdit.container.tsx`).
-   Susunan ini dipakai jika satu halaman berisi beberapa menu/tab yang masing-masing punya data dan aksi sendiri. Beberapa halaman terpisah (list + add + edit) tetap memakai susunan 3a–3c.

### g. Placeholder

Pattern `coming-soon`.

```tsx
const BatchInvoiceGeneratorPage = () => <PageComingSoonLayout />

export default BatchInvoiceGeneratorPage
```

Route, menu, dan path tetap didaftarkan seperti page biasa (lihat [page.md](page.md) bagian 1), supaya menu sudah bisa diakses. Acuan: billing `page/batchInvoiceGenerator/BatchInvoiceGenerator.page.tsx`.

## 4. Kasus Nyata

Keputusan komponen di service yang sudah berjalan, beserta alasannya. Pakai sebagai pembanding saat kebutuhan baru mirip dengan salah satu kasus.

| Kasus                                                         | Keputusan                                                                                                                                                           | Alasan                                                                                                          |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Invoice (billing `page/invoice/`)                             | List mode card/table + detail off-canvas 80%. Add/edit/draft di halaman terpisah dengan `NavBreadcrumb`, sidebar disembunyikan, review di off-canvas sebelum submit | Form banyak section dan ada perhitungan total; add, edit, draft memakai satu `MainForm`                         |
| Setting General (billing, customer, workspace)                | `PageTitle` + `CardNavTab`; tiap tab `TableThemeLogic` + `ModalWithActionFormCRUDLogic` + `ConfirmRemoveListLogic`                                                  | Data referensi kecil (nama, deskripsi, 1–2 field tambahan)                                                      |
| Status dengan warna dari BE (`SettingGeneralTabStatus`)       | Badge `BadgeStatusGeneral` + `otherStyle` dari helper; input warna lewat `SelectOptionColor`                                                                        | Warna ditentukan di data, bukan di frontend (bagian 2d)                                                         |
| Whitelist Blacklist Customer (customer)                       | `ModalWithActionFormCRUDLogic` dengan satu textarea di `externalForm`                                                                                               | Hanya satu field                                                                                                |
| FOC Request (customer `page/focRequest/`)                     | Create di `OffCanvasWithActionFormCRUDLogic`; edit di modal; approve/reject banyak data lewat checkbox per baris + `FooterSubmit` → konfirmasi → hasil              | Form create sedang dan list perlu tetap terlihat; edit hanya beberapa field; proses batch butuh ringkasan hasil |
| B2B Partner (customer `page/b2bPartner/`)                     | List + detail off-canvas berisi beberapa section; section punya modal sendiri                                                                                       | Detail panjang dengan aksi per section                                                                          |
| Product Marketing (business `page/productMarketing/`)         | Halaman detail terpisah: `NavBreadcrumb` + `PageTitle` dengan Edit/Back, `Card` info utama + `CardNavTab` (Add On, Information). Hapus hanya dari list              | Detail punya beberapa tab; edit di halaman edit sendiri                                                         |
| Detail Broadcast Template (customer)                          | `ModalMiddle` + `VerticalDataPreview`                                                                                                                               | Detail hanya beberapa field                                                                                     |
| Batch Invoice Generator (customer)                            | Form satu `Card` + `FormUploadFile` (CSV) → `ModalConfirm` → `ModalMiddle` "sedang diproses"                                                                        | Form pendek; proses berjalan di backend                                                                         |
| Batch Invoice Generator (billing)                             | `PageComingSoonLayout`                                                                                                                                              | Menu sudah dibutuhkan, susunan halaman belum diputuskan                                                         |
| Generate Billing Statement (billing `page/billingStatement/`) | Halaman form terpisah + `ModalMiddle` preview dokumen sebelum Generate                                                                                              | Pengguna perlu melihat hasil dokumen sebelum dibuat                                                             |
| Edit customer di dalam fitur Customer (customer)              | Form di dalam container, tombol Cancel/Submit di `componentAction`                                                                                                  | Sub-halaman fitur besar tanpa route sendiri (bagian 1c)                                                         |

## 5. Kesalahan Umum

Setiap poin ditemukan di service yang sudah berjalan. Jangan disalin saat mengambil kode dari sana.

### Susunan dan wadah

1. **`CardNavTab` dibungkus `Card` atau `CardListData`.** `CardNavTab` sudah berupa card. Contoh salah: customer `page/customer/component/logHistory/MainContent.logHistory.tsx`. Lihat [tab.md](tab.md).
2. **`CardListData` dipakai sebagai kartu section di form**, sementara section lain di form yang sama memakai `Card`. Contoh salah: billing `page/invoice/component/section/InvoiceAddOnSection.tsx`. Section form memakai `Card` (bagian 2f).
3. **`AdvanceSearch` kosong (`formRequest={{}}`) dipakai sebagai pemberi jarak.** Contoh salah: customer `page/broadcast/template/BroadcastTemplate.page.tsx`. Pakai class margin.
4. **Lebar off-canvas dengan satuan acak** (`70%`, `75vw`, `600`). Pakai ukuran baku di bagian 1a.
5. **Sidebar disembunyikan di tempat yang berbeda-beda** dalam satu fitur. Ikuti bagian 1b.
6. **Tombol Delete di halaman detail terpisah.** Hapus dilakukan dari list; header detail hanya Edit dan Back (bagian 3d).

### Komponen dan data

7. **Cek permission ke konstanta, bukan ke context.** `accessPermissions.broadcast.create ? ...` selalu bernilai true karena isinya string. Contoh salah: customer `BroadcastTemplate.page.tsx`. Yang benar: `__permissions[accessPermissions.customer.component.create]` (customer `SettingCustomerTabSocialStatus.tsx`).
8. **Fetch manual dengan `useState` + `useEffect` di komponen.** Contoh salah: customer `page/b2bPartner/component/GenerateBillingStatementSection.tsx`. Pakai `useDataListHook`, `useDataDetailHook`, atau store.
9. **Dropdown untuk data yang sama ditulis ulang** dengan `SelectOption` biasa + `useDataListHook` lokal. Contoh salah: dropdown alasan di billing `InvoiceMainInformationSection.tsx` dan `ModalConfirmRemoveWithReason.tsx`. Buat satu `SelectOption<Nama>` dengan store, dan pakai komponen yang sudah ada (bagian 2a). **Pengecualian:** opsi yang datanya dikelola di halaman yang sama dan harus langsung berubah setelah aksi (mis. opsi Type di form Item Type, sementara Type di-CRUD di tab lain pada halaman Invoice Setting) memakai `SelectOption` dengan list dari `WrapBuildContext` halaman, bukan store. Store hanya mengambil data sekali (`__handleGet` tidak fetch ulang jika list sudah terisi). Acuan: billing `page/setting/invoice/container/SettingInvoiceTabItemType.tsx`. **Pengecualian kedua:** dropdown yang tidak butuh store dan pemilihannya mengisi lebih dari satu key (mis. alasan void: `reasonId` + `reasonNote`) cukup `SelectOption` langsung di pemanggil, dengan `_configList(__list)` untuk `value`/`options`, handler sendiri, dan data dari `useDataListHook` pemanggil. Tidak perlu `SelectOption<Nama>` baru. Acuan: billing `common/dataPage/invoice/component/ModalConfirmRemoveWithReason.tsx`.
10. **Data store dimutasi saat render.** `__list.sort(...)` mengubah array di state zustand. Contoh salah: customer `page/blocking/Blocking.page.tsx`. Salin dulu (`[...__list].sort(...)`), dan jangan pakai hasilnya sebagai dependency `useEffect`.
11. **Key `useDualModeHook` disalin dari fitur lain.** Contoh salah: billing `Invoice.page.tsx` memakai `CUSTOMER_PAGE_KEY`, sehingga mode tampilan tersimpan bercampur. Buat key per page.
12. **Objek warna dari API ditulis langsung di `otherStyle`** (`{ backgroundColor: vm.status?.color?.backgroundColor, color: vm.status?.color?.color || 'transparent' }`) dan diulang di banyak file. Fallback `'transparent'` membuat teks badge tidak terlihat. Pakai helper `backgroundColorAndColor<Nama>` (bagian 2d).

### Elemen dan lokasi file

13. **`<button>` HTML atau `<p>` yang bisa diklik** di samping komponen tombol. Contoh salah: customer `SettingCustomerTabSocialStatus.tsx` (`<button>`), billing `InvoiceMainLayout.tsx` (`<p>` "Generate PDF"), business `NotificationBlueprintDetail.page.tsx` (`<button>` Edit/Back). Pakai `BtnPrimary`/`BtnInfo`/`BtnDanger`, atau `HyperLink` untuk link. Teks aksi tanpa URL (mis. "Generate Link", "See All (n)") memakai `HyperLink` dengan `isOverrideUrl` + `actions.click` (tambahkan `d-block w-fit-content` jika harus satu baris sendiri), bukan `<p onClick>`. Acuan: billing `page/invoice/component/InvoiceMainLayout.tsx` (`ActionPreviewInvoice`).
14. **Komponen dari fitur lain diimpor lewat `@/page/<fitur-lain>/...`.** Contoh salah: customer `BatchInvoiceGeneratorForm.tsx` mengimpor `ButtonDownloadExampleBroadcast` dari `page/broadcast`. Pindahkan komponen yang dipakai lintas fitur ke `common/` (lihat [folder-structure.md](folder-structure.md) bagian "Di Mana Menaruh Kode Baru"). Untuk **tipe**: pakai tipe dari sumber data bersamanya (mis. `Selected<Nama>` di `common/dataForm/type/` untuk data dari store/dropdown, tipe di `common/dataPage/<domain>/type/`), bukan mengimpor dari `@/page/<fitur-lain>` dan bukan memindahkan tipe domain ke `src/type/` (lihat [folder-structure.md](folder-structure.md) bagian `type/`). Contoh: billing invoice memakai `SelectedInvoiceTypeResponse`, bukan `InvoiceTypeResponse` dari `page/setting`.
