import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const hash: number = Math.floor(Math.random() * 90000) + 10000
const port: number = 7000

const _resolvePath = (relativePath: string): string =>
    fileURLToPath(new URL(relativePath, import.meta.url))

export default defineConfig(() => {
    return {
        base: '/',
        plugins: [react()],
        resolve: {
            alias: {
                '~bootstrap': _resolvePath('./node_modules/bootstrap'),
                '~bootstrap-icons': _resolvePath(
                    './node_modules/bootstrap-icons',
                ),
                '~gx-core-theme': _resolvePath('./node_modules/gx-core-theme'),
                '@': _resolvePath('./src'),
            },
            extensions: ['.js', '.ts', '.tsx', '.jsx'],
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
            // Sementara (sampai theme diport ke Bootstrap 6): gx-core-theme berisi
            // selector tidak valid (`::before.checkbox-primary-brand`) yang ditolak
            // minifier lightningcss. Rule itu dibuang, sama seperti di browser.
            lightningcss: {
                errorRecovery: true,
            },
            preprocessorOptions: {
                scss: {
                    additionalData: '@use "sass:math";',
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
