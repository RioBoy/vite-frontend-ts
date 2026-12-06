import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import * as path from 'path'

const hash: number = Math.floor(Math.random() * 90000) + 10000
const port: number = 7000

export default defineConfig(() => {
    return {
        base: '/',
        plugins: [react()],
        resolve: {
            alias: {
                '~bootstrap': path.resolve(__dirname, 'node_modules/bootstrap'),
                '~bootstrap-icons': path.resolve(
                    __dirname,
                    'node_modules/bootstrap-icons',
                ),
                '~gx-core-theme': path.resolve(
                    __dirname,
                    'node_modules/gx-core-theme',
                ),
                '@': path.resolve(__dirname, './src'),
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
            force: true,
            rollupOptions: {
                output: {
                    entryFileNames: 'assets/[name]' + hash + '.js',
                    chunkFileNames: 'assets/[name]' + hash + '.js',
                    assetFileNames: 'assets/[name]' + hash + '.[ext]',
                    manualChunks: {
                        bootstrap: ['bootstrap'],
                    },
                },
            },
            assets: [
                {
                    from: './public/.htaccess',
                    to: '.htaccess',
                },
            ],
        },
        force: true,
        css: {
            preprocessorOptions: {
                scss: {
                    api: 'modern-compiler',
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
