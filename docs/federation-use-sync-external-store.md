# Resep: `use-sync-external-store` di Module Federation

Resep ini **tidak dipasang default** di boilerplate. Pakai hanya jika service memasang library yang bergantung pada paket CommonJS `use-sync-external-store` (mis. BlockNote, Tiptap) dan error di bawah muncul saat service dimuat di shell GX ONE. Sumber: workspace (`gxone-fe-workspace-management`), editor Glossary/Xtremepedia.

## Gejala

Standalone (`npm run dev`) berjalan normal, tetapi saat dimuat sebagai remote di shell GX ONE komponen library gagal dirender:

```
Cannot read properties of null (reading 'useRef')
```

## Penyebab

`use-sync-external-store/shim` dan `use-sync-external-store/shim/with-selector` adalah paket CommonJS yang me-`require('react')`. Plugin federation hanya mengalihkan impor ESM ke React milik shell (`shared`), sehingga `require` itu memuat React lokal remote. Akibatnya ada dua salinan React di halaman, dan hook dipanggil di React yang tidak sedang merender.

## Solusi

Alihkan kedua path paket ke helper ESM di `src/helper/` lewat alias Vite. Helper mengimpor `react` secara ESM, jadi ikut dialihkan ke React shell. React 18 sudah punya `useSyncExternalStore`, jadi shim cukup meneruskannya.

### 1. `src/helper/useSyncExternalStoreShim.helper.ts`

```ts
import { useSyncExternalStore } from 'react'

// Pengganti `use-sync-external-store/shim` (alias di vite.config.ts).
// Paket aslinya CommonJS dan me-require React lokal remote, sehingga saat dimuat di shell GX ONE
// ada dua salinan React ("Cannot read properties of null (reading 'useRef')", editor Glossary).
// Impor ESM ini dialihkan plugin federation ke React milik shell. React 18 sudah punya hook ini.
export { useSyncExternalStore }

// Default export untuk pemakai yang mengimpor paket aslinya sebagai default
export default { useSyncExternalStore }
```

### 2. `src/helper/useSyncExternalStoreWithSelector.helper.ts`

Port implementasi resmi React (`use-sync-external-store` 1.x). Versi asli memakai `useMemo`; di sini getter disimpan di `useRef` sesuai aturan project (tanpa `useMemo`).

```ts
import { useDebugValue, useEffect, useRef, useSyncExternalStore } from 'react'

// Pengganti `use-sync-external-store/shim/with-selector` (alias di vite.config.ts), dipakai BlockNote
// dan Tiptap. Port dari implementasi resmi React (use-sync-external-store 1.x) dengan impor ESM supaya
// memakai React milik shell GX ONE (lihat useSyncExternalStoreShim.helper.ts).
// Versi asli memakai useMemo untuk getter ber-selector; di sini getter disimpan di useRef dan dibuat
// ulang setiap kali dependency-nya berubah (aturan project: tanpa useMemo).

type _Instance<Selection> = {
    hasValue: boolean
    value: Selection | null
}

type _Getters<Snapshot> = {
    deps: unknown[]
    getSelection: () => unknown
    getServerSelection: (() => unknown) | undefined
    _snapshot?: Snapshot
}

const _isSameDeps = (prev: unknown[], next: unknown[]): boolean =>
    prev.length === next.length &&
    prev.every((value, index) => Object.is(value, next[index]))

export const useSyncExternalStoreWithSelector = <Snapshot, Selection>(
    subscribe: (onStoreChange: () => void) => () => void,
    getSnapshot: () => Snapshot,
    getServerSnapshot: undefined | null | (() => Snapshot),
    selector: (snapshot: Snapshot) => Selection,
    isEqual?: (a: Selection, b: Selection) => boolean,
): Selection => {
    // Snapshot terakhir yang sudah dirender
    const instRef = useRef<_Instance<Selection> | null>(null)

    if (instRef.current === null) {
        instRef.current = { hasValue: false, value: null }
    }

    const inst = instRef.current

    const deps = [getSnapshot, getServerSnapshot, selector, isEqual]
    const gettersRef = useRef<_Getters<Snapshot> | null>(null)

    if (
        gettersRef.current === null ||
        !_isSameDeps(gettersRef.current.deps, deps)
    ) {
        // State memo lokal untuk satu set dependency (sama dengan closure di dalam useMemo versi asli)
        let hasMemo = false
        let memoizedSnapshot: Snapshot
        let memoizedSelection: Selection

        const memoizedSelector = (nextSnapshot: Snapshot): Selection => {
            if (!hasMemo) {
                hasMemo = true
                memoizedSnapshot = nextSnapshot

                const nextSelection = selector(nextSnapshot)

                // Pakai ulang nilai yang sedang dirender bila dianggap sama, supaya memo di bawahnya terjaga
                if (
                    isEqual !== undefined &&
                    inst.hasValue &&
                    isEqual(inst.value as Selection, nextSelection)
                ) {
                    memoizedSelection = inst.value as Selection

                    return memoizedSelection
                }

                memoizedSelection = nextSelection

                return nextSelection
            }

            // Snapshot sama dengan sebelumnya: pakai hasil selector sebelumnya
            if (Object.is(memoizedSnapshot, nextSnapshot)) {
                return memoizedSelection
            }

            const nextSelection = selector(nextSnapshot)

            if (
                isEqual !== undefined &&
                isEqual(memoizedSelection, nextSelection)
            ) {
                return memoizedSelection
            }

            memoizedSnapshot = nextSnapshot
            memoizedSelection = nextSelection

            return nextSelection
        }

        const maybeGetServerSnapshot = getServerSnapshot ?? null

        gettersRef.current = {
            deps,
            getSelection: () => memoizedSelector(getSnapshot()),
            getServerSelection:
                maybeGetServerSnapshot === null
                    ? undefined
                    : () => memoizedSelector(maybeGetServerSnapshot()),
        }
    }

    const value = useSyncExternalStore(
        subscribe,
        gettersRef.current.getSelection as () => Selection,
        gettersRef.current.getServerSelection as (() => Selection) | undefined,
    )

    useEffect(() => {
        inst.hasValue = true
        inst.value = value
    }, [value])

    useDebugValue(value)

    return value
}

// Default export untuk pemakai yang mengimpor paket aslinya sebagai default (mis. zustand)
export default { useSyncExternalStoreWithSelector }
```

### 3. Alias di `vite.config.ts`

Alias berbentuk regex, jadi `resolve.alias` diubah dari objek menjadi array. Alias yang sudah ada (`~bootstrap`, `~bootstrap-icons`, `~gx-core-theme`, `@`) dipindah ke bentuk `{ find, replacement }`, lalu tambahkan dua entri berikut:

```ts
resolve: {
    alias: [
        // ...alias yang sudah ada dalam bentuk { find, replacement }
        // use-sync-external-store (CommonJS, dipakai BlockNote/Tiptap) me-require React lokal remote.
        // Dialihkan ke versi ESM di src/helper supaya memakai React milik shell GX ONE (federation)
        {
            find: /^use-sync-external-store\/shim\/with-selector(\.js)?$/,
            replacement: path.resolve(
                __dirname,
                './src/helper/useSyncExternalStoreWithSelector.helper.ts',
            ),
        },
        {
            find: /^use-sync-external-store\/shim(\/index\.js)?$/,
            replacement: path.resolve(
                __dirname,
                './src/helper/useSyncExternalStoreShim.helper.ts',
            ),
        },
    ],
},
```

Urutan penting: `with-selector` ditulis sebelum `shim`.

### 4. Dokumentasi project

-   Tambahkan kedua helper ke tabel `helper/` di `.claude/skills/gx-coding/references/folder-structure.md`.
-   Catat keputusan di `docs/specs/000-project/architecture.md` (log keputusan).

## Verifikasi

1. `npx tsc -p tsconfig.app.json --noEmit` dan `npm run build` lolos.
2. Muat service sebagai remote di shell GX ONE, buka halaman yang memakai library tersebut: tidak ada error `useRef` di console.
