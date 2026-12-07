import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'

const hash: number = Math.floor(Math.random() * 90000) + 10000
const port: number = 7000

const _resolvePath = (relativePath: string): string =>
    fileURLToPath(new URL(relativePath, import.meta.url))

export default defineConfig(() => {
    return {
        base: '/',
        // React Compiler (Babel): memoization otomatis, jadi kode tidak memakai
        // memo/useMemo/useCallback. Komponen yang melanggar Rules of React
        // dilewati compiler; cek dengan `npm run lint` (aturan react-hooks).
        plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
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
