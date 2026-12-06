<!-- Dibuat oleh scripts/build-plugin.mjs dari docs/components/structure.md. Jangan edit manual. -->

# Struktur Aplikasi

Kerangka aplikasi: layout utama (navbar, sidebar, menu), pembungkus route dengan cek akses, portal untuk modal, halaman status (403, 404, coming soon), dan wrapper aplikasi.

Komponen di sini **tingkat C**: dipasang sekali di level aplikasi atau route, bukan di isi halaman fitur, sehingga hanya didokumentasikan. Pengecualiannya halaman status (C\*), yang dipratinjau di katalog.

## Susunan Aplikasi

```
App.tsx
├── route publik (AuthRoute: login dev)
└── MainLayoutWrap              # route privat
    ├── PrivatePageWrap         # redirect ke login jika belum ada token
    ├── WrapGlobalPrivateContext (profil, roles, permissions, dark mode)
    ├── NavbarLayout · SidebarLayout (MainMenu)
    └── Route per halaman
        └── SuspenseLayout (judul, cek akses lewat WrapPermissionLayout)
            └── <Fitur>.page
                └── CreatePortalLayout (modal, off-canvas)
```

Menambah halaman baru: daftarkan path, route di `App.tsx` (dibungkus `SuspenseLayout`), dan menu di `MainMenu`. Langkah lengkapnya ada di rule `page.md` setiap projek.

## Route dan Akses

### `SuspenseLayout`

| File                                   | Status | Tingkat |
| -------------------------------------- | ------ | ------- |
| `component/layout/Suspense.layout.tsx` | aktif  | C       |

Pembungkus setiap route privat: memuat halaman secara lazy, mengatur judul tab browser dan navbar, lalu mengecek akses.

**Prop penting:** `titlePage`, `titleNavbar`, `permission`, `role`, `isOtherCheckBy`, `isCheckPermission`

```tsx
<Route
    path={actionRemoveBaseURLHelper(examplePath.main)}
    element={
        <SuspenseLayout
            titlePage="<Nama Service>"
            titleNavbar="Example"
            permission={accessPermissions.example.view}>
            <ExamplePage />
        </SuspenseLayout>
    }
/>
```

### `WrapPermissionLayout`

| File                                         | Status | Tingkat |
| -------------------------------------------- | ------ | ------- |
| `component/layout/WrapPermission.layout.tsx` | aktif  | C       |

Mengecek `permission`, `role`, atau fungsi `isOtherCheckBy`; menampilkan halaman 403 jika tidak lolos. Dipakai `SuspenseLayout`.

**Prop penting:** `permission`, `role`, `isOtherCheckBy`, `isCheckPermission`

Catatan: boilerplate belum punya data akses aktif; setiap projek mengisinya sendiri.

## Portal

### `CreatePortalLayout`

| File                                       | Status | Tingkat |
| ------------------------------------------ | ------ | ------- |
| `component/layout/CreatePortal.layout.tsx` | aktif  | C       |

Merender isinya langsung ke `document.body`. **Wajib** untuk semua modal dan off-canvas, supaya tidak terpotong layout.

**Pakai jika:** satu `CreatePortalLayout` di akhir halaman, sejajar dengan konten utama. Komponen yang punya modal sendiri (container tab, section off-canvas) merender `CreatePortalLayout` sendiri.

```tsx
<>
    <CardListData title="Example">...</CardListData>

    <CreatePortalLayout>
        <ModalWithActionFormCRUDLogic ... />
        <ConfirmRemoveListLogic ... />
    </CreatePortalLayout>
</>
```

## Halaman Status

### `Page403Layout`

| File                                  | Status | Tingkat |
| ------------------------------------- | ------ | ------- |
| `component/layout/Page403.layout.tsx` | aktif  | C\*     |

Halaman "akses ditolak". Ditampilkan otomatis oleh `WrapPermissionLayout`.

### `Page404Layout`

| File                                  | Status | Tingkat |
| ------------------------------------- | ------ | ------- |
| `component/layout/Page404.layout.tsx` | aktif  | C\*     |

Halaman "Page not found" dengan tombol kembali.

**Prop penting:** `to` (tujuan tombol kembali, default `/`)

### `PageComingSoonLayout`

| File                                         | Status | Tingkat |
| -------------------------------------------- | ------ | ------- |
| `component/layout/PageComingSoon.layout.tsx` | aktif  | C\*     |

Placeholder untuk menu yang belum siap. Route dan menu tetap didaftarkan supaya menu sudah bisa diakses.

```tsx
const BatchInvoiceGeneratorPage = () => <PageComingSoonLayout />
```

## Layout Utama

### `NavbarLayout`

| File                                 | Status | Tingkat |
| ------------------------------------ | ------ | ------- |
| `component/layout/Navbar.layout.tsx` | aktif  | C       |

Navbar atas: judul halaman, toggle dark mode, refresh akses, notifikasi, dan logout.

### `NotificationList`

| File                                              | Status | Tingkat |
| ------------------------------------------------- | ------ | ------- |
| `component/layout/component/NotificationList.tsx` | aktif  | C       |

Dropdown notifikasi di navbar (tampil mulai layar `sm`).

### `SidebarLayout`

| File                                  | Status | Tingkat |
| ------------------------------------- | ------ | ------- |
| `component/layout/Sidebar.layout.tsx` | aktif  | C       |

Sidebar utama berisi logo dan menu. Bisa disembunyikan untuk halaman yang butuh lebar ([patterns](../patterns.md#1-memilih-wadah)).

### `MainMenu`

| File                                   | Status | Tingkat |
| -------------------------------------- | ------ | ------- |
| `component/layout/_menu/Main.menu.tsx` | aktif  | C       |

Daftar menu sidebar, termasuk menu dengan sub-menu. Setiap projek mengisi menunya sendiri.

**Catatan:** untuk menyembunyikan menu berdasarkan akses, bungkus item dengan kondisi dari `__permissions` / `__roles` (`useGlobalPrivateContext()`).

```tsx
<li className="">
    <LinkMenu
        name="Example"
        icon={<Home variant="Bulk" />}
        to={examplePath.main}
    />
</li>
```

### `ShortAddDropdownMenu`

| File                                               | Status | Tingkat |
| -------------------------------------------------- | ------ | ------- |
| `component/layout/_menu/ShortAddDropdown.menu.tsx` | aktif  | C       |

Menu "tambah cepat" di navbar berisi tautan ke halaman tambah data lintas service, dengan shortcut.

### `SidebarSecondLayout`

| File                                        | Status | Tingkat |
| ------------------------------------------- | ------ | ------- |
| `component/layout/SidebarSecond.layout.tsx` | aktif  | C       |

Sidebar kedua di samping konten, dengan judul, tombol aksi, dan pencarian lanjutan.

**Pakai jika:** halaman dengan daftar pilihan di samping (mis. kategori) dan isi di kanan.

**Prop penting:** `title`, `isUseActionElement` + `titleActionElement` + `actionsElement.handleClick`, `isUseAdvanceSearch`, `search`

## Wrapper Aplikasi

### `MainLayoutWrap`

| File                                     | Status | Tingkat |
| ---------------------------------------- | ------ | ------- |
| `component/wrapping/MainLayout.wrap.tsx` | aktif  | C       |

Layout halaman privat: cek login, context global, navbar, sidebar, dan area konten. Dipasang sekali di `App.tsx`.

### `PrivatePageWrap`

| File                                      | Status | Tingkat |
| ----------------------------------------- | ------ | ------- |
| `component/wrapping/PrivatePage.wrap.tsx` | aktif  | C       |

Mengarahkan ke halaman login jika token belum ada. Dipakai `MainLayoutWrap`.

### `FormWrap`

| File                               | Status | Tingkat |
| ---------------------------------- | ------ | ------- |
| `component/wrapping/Form.wrap.tsx` | aktif  | C       |

Elemen `<form>` yang mencegah reload halaman, lalu memanggil `actions.handleSubmit`. Dipakai di setiap form bersama `WrapFormContext` ([form](form.md)).

**Prop penting:** `actions.handleSubmit` (wajib), `className`

```tsx
<FormWrap actions={{ handleSubmit: _handleSubmit }}>
    <WrapFormContext
        formRequest={formRequest}
        actions={{ change: nestedForm._handleChange }}>
        ...
    </WrapFormContext>
</FormWrap>
```

### `ErrorBoundary`

| File                                   | Status | Tingkat |
| -------------------------------------- | ------ | ------- |
| `component/wrapping/ErrorBoundary.tsx` | aktif  | C       |

Menangkap error JavaScript supaya aplikasi tidak blank, lalu menampilkan pesan error.

### `AppRouteWrap`

| File                                   | Status | Tingkat |
| -------------------------------------- | ------ | ------- |
| `component/wrapping/AppRoute.wrap.tsx` | lama   | C       |

Pembungkus `Routes` dari daftar route. Tidak dipakai di projek mana pun (inventaris 2026-11-29); route didaftarkan langsung di `App.tsx`.
