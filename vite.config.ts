import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import { federation } from '@module-federation/vite'
import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'

const hash: number = Math.floor(Math.random() * 90000) + 10000
const port: number = 7000

const _resolvePath = (relativePath: string): string =>
    fileURLToPath(new URL(relativePath, import.meta.url))

// Varian mfe: aplikasi di-expose lewat Module Federation dan dimuat base app
// GX ONE (host). Nama federation = nama package (`gxone-fe-<service>`).
const federationName: string = 'gxone-fe-customer'

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd())

    return {
        // URL publik remote: chunk dan aset dimuat dari domain remote, bukan host.
        base: env.VITE_DOMAIN_URL || '/',
        // React Compiler (Babel): memoization otomatis, jadi kode tidak memakai
        // memo/useMemo/useCallback. Komponen yang melanggar Rules of React
        // dilewati compiler; cek dengan `npm run lint` (aturan react-hooks).
        plugins: [
            react(),
            babel({ presets: [reactCompilerPreset()] }),
            federation({
                name: federationName,
                filename: 'remoteEntry.js',
                exposes: {
                    './App': './src/ShareApp.tsx',
                },
                // Satu instance di halaman (host + semua remote). `bootstrap`
                // ikut dibagi supaya data API (`data-bs-toggle`) tidak terpasang
                // dua kali.
                shared: {
                    react: { singleton: true },
                    'react-dom': { singleton: true },
                    'react-router': { singleton: true },
                    zustand: { singleton: true },
                    bootstrap: { singleton: true },
                },
                // CSS aplikasi (satu file, cssCodeSplit: false) ikut dimuat saat host
                // memuat `./App`; tanpa ini host tidak mendapat style remote.
                bundleAllCSS: true,
                dts: false,
            }),
        ],
        resolve: {
            alias: {
                '~bootstrap': _resolvePath('./node_modules/bootstrap'),
                '~bootstrap-icons': _resolvePath(
                    './node_modules/bootstrap-icons',
                ),
                '@': _resolvePath('./src'),
            },
            extensions: ['.js', '.ts', '.tsx', '.jsx'],
            // Satu salinan React untuk semua library (dev pre-bundle dan build).
            // Library yang memasang React sendiri (mis. react-nestable dengan
            // React 18) memicu React #525 tanpa ini.
            dedupe: ['react', 'react-dom'],
        },
        define: {
            __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
        },
        build: {
            modulePreload: true,
            target: 'esnext',
            cssCodeSplit: false,
            minify: true,
            chunkSizeWarningLimit: 1000,
            assetsInlineLimit: 0,
            rolldownOptions: {
                output: {
                    entryFileNames: 'assets/[name]' + hash + '.js',
                    chunkFileNames: 'assets/[name]' + hash + '.js',
                    assetFileNames: 'assets/[name]' + hash + '.[ext]',
                },
            },
        },
        css: {
            preprocessorOptions: {
                scss: {
                    quietDeps: true,
                },
            },
        },
        server: {
            // Dibutuhkan host saat memuat remote dari dev server
            origin: `http://localhost:${port}`,
            strictPort: true,
            port,
            hmr: {
                overlay: false,
            },
        },
        preview: {
            port,
        },
    }
})
