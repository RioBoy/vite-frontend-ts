# Halaman dengan Tab (`CardNavTab`)

Dipakai untuk halaman berisi beberapa tab, mis. Setting General (pattern `setting-tab-crud`). Acuan: `page/setting/general/SettingGeneral.page.tsx` di `gxone-fe-billing-management`.

```
page/setting/general/
├── SettingGeneral.page.tsx
├── container/                          # satu file per tab, datar (tanpa subfolder)
│   ├── SettingGeneralTabConfiguration.tsx
│   ├── SettingGeneralTabReason.tsx
│   └── SettingGeneralTabStatus.tsx
├── param/settingGeneral.param.ts       # default form/search semua tab
└── type/settingGeneral.type.ts         # tipe semua tab
```

```tsx
import CardNavTab from '@/component/card/CardNavTab'
import PageTitle from '@/component/general/PageTitle'
import { objectTab, objectTabContent } from '@/config/objectNavTab.config'
import SettingGeneralTabConfiguration from './container/SettingGeneralTabConfiguration'
import SettingGeneralTabReason from './container/SettingGeneralTabReason'
import SettingGeneralTabStatus from './container/SettingGeneralTabStatus'

const SettingGeneralPage = () => {
    return (
        <>
            <div className="mb-4">
                <PageTitle title="General Setting" />
            </div>

            <CardNavTab
                tabs={[
                    objectTab('Configuration', 'tabConfiguration'),
                    objectTab('Reason', 'tabReason'),
                    objectTab('Status', 'tabStatus'),
                ]}
                tabContents={[
                    objectTabContent('', <SettingGeneralTabConfiguration />),
                    objectTabContent('', <SettingGeneralTabReason />),
                    objectTabContent('', <SettingGeneralTabStatus />),
                ]}
            />
        </>
    )
}
```

Aturan:

-   Judul halaman memakai `PageTitle` di dalam `<div className="mb-4">`, lalu `CardNavTab` langsung. `CardNavTab` sudah berupa `card`; **jangan** dibungkus `CardListData` atau card lain.
-   **Jangan** memberi jarak lewat `classNameTabContent` (mis. `pt-3`). Jarak diatur dari isi tab (lihat "Isi tab" di bawah).
-   `param/` dan `type/` berada di level halaman dan dipakai bersama semua tab, bukan di subfolder per tab.
-   Key tab (`objectTab(name, key)`) ditulis sebagai string literal di JSX dengan format `tab<Nama>`. **Jangan** dibuat konstanta di `src/config/`.
-   Judul konten yang kosong ditulis `''`, bukan `undefined`: `objectTabContent('', <Container />)`.
-   Urutan `tabContents` sama dengan urutan `tabs`.
-   Satu tab = satu file di `container/`, dengan nama `<Halaman>Tab<Nama>` (mis. `SettingGeneralTabStatus`).
-   Prop `id`:
    -   Jika halaman hanya punya **satu** `CardNavTab`, jangan isi `id` (pakai default `nav-tab-card`).
    -   Jika halaman punya **dua atau lebih** `CardNavTab`, isi `id` di setiap `CardNavTab` dengan string literal kebab-case `<halaman>-nav-tab` (mis. `id="setting-general-nav-tab"`), supaya ID elemen tidak bentrok. ID ini juga tidak dibuat konstanta di `config/`.

### Isi tab

Acuan: `page/setting/general/container/SettingGeneralTabStatus.tsx` (dengan filter) dan `SettingGeneralTabEmail.tsx` (tanpa filter) di `gxone-fe-customer-management`.

**Tanpa search/filter**: header `row mb-4`, lalu tabel.

```tsx
return (
    <>
        <div className="row mb-4">
            <div className="md:col">
                <h5 className="fw-500 fs-18 text-neutral-100">Email</h5>
            </div>
        </div>

        <div className="row overflow-y position-relative">
            <div className="md:col-12">
                <TableThemeLogic ths={[...]} isLoading={__isLoading} isWrapHeader>
                    {/* baris */}
                </TableThemeLogic>
            </div>
        </div>

        <CreatePortalLayout>{/* modal form tab ini */}</CreatePortalLayout>
    </>
)
```

**Dengan search/filter**: header `row` **tanpa** `mb-4`, lalu `AdvanceSearch` dengan `classNameForm="mt-3 mb-4"`, lalu tabel.

```tsx
const { __list, __isLoading, __search, __actionPagination, __actionChange, __actionClear } =
    useDataListHook({
        urlAPI: apiSettingStatus.list,
        advancedSearch: { typeId: '' },
    })

return (
    <>
        <div className="row">
            <div className="md:col">
                <h5 className="fw-500 fs-18 text-neutral-100">Status</h5>
            </div>
        </div>

        <AdvanceSearch
            formRequest={__search}
            isLoading={__isLoading}
            actions={{
                clear: __actionClear,
                pagination: __actionPagination,
                change: __actionChange,
            }}
            isMaxMonthRange={false}
            isBranchOffice={false}
            isUseDefaultDateRange={false}
            isStatus={false}
            isAdvance={false}
            baseContent={
                <div className="md:col-4 lg:col-3 lg:mb-0 mb-2">
                    <SelectOptionStatusType label="Status Type" name="typeId" isUseHook className="mb-0" />
                </div>
            }
            classNameForm="mt-3 mb-4"
        />

        <div className="row overflow-y position-relative">
            <div className="md:col-12">
                <TableThemeLogic ths={[...]} isLoading={__isLoading} isWrapHeader>
                    {/* baris */}
                </TableThemeLogic>
            </div>
        </div>
    </>
)
```

Aturan isi tab:

-   Teks `h5` header sama dengan nama tab di `objectTab`.
-   Tabel (`TableThemeLogic`) ditulis langsung di file tab. Pisahkan ke komponen hanya jika tabel yang sama dipakai di tempat lain.
-   Opsi bawaan `AdvanceSearch` yang tidak dipakai dimatikan (`isAdvance`, `isBranchOffice`, `isStatus`, `isUseDefaultDateRange`, `isMaxMonthRange` = `false`). Filter tab ditaruh di `baseContent`.
-   Filter di `baseContent` memakai komponen `common/dataForm/` dengan `isUseHook`, supaya nilainya terhubung ke `__search` lewat context `AdvanceSearch`. Jangan memakai `SelectOption` biasa dengan `useEffect` fetch dan handler manual di file tab.
-   Jika sumber dropdown belum punya komponen di `common/dataForm/`, buat `SelectOption<Nama>` baru di sana ([form.md](form.md) bagian "Membuat `SelectOption<Nama>`"). Data dropdown diambil dari store Zustand (`store/use<Nama>.store.ts`) jika dipakai ulang.
-   Mengganti filter tidak langsung request; data dimuat ulang lewat tombol Search `AdvanceSearch`. Lihat [api-state-data-flow.md](api-state-data-flow.md) bagian "Kapan request dikirim".
-   Jika API list tidak menerima `search`/`page`, lihat [api-state-data-flow.md](api-state-data-flow.md) bagian "API tanpa search / page".
-   Data yang dikelola satu tab dan dipakai tab lain di halaman yang sama (mis. list Type yang menjadi opsi di form Item Type) dimuat sekali di page dan dibagikan lewat `WrapBuildContext`, supaya tab lain langsung melihat perubahan tanpa request ulang. Jangan memakai store untuk data ini. Lihat [api-state-data-flow.md](api-state-data-flow.md) bagian "Data bersama di dalam fitur" dan [composition.md](composition.md) §5 no. 9. Acuan: billing `page/setting/invoice/SettingInvoice.page.tsx`.
