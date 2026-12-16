import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['favicon.ico'],
            manifest: {
                name: 'RupeeSense ML',
                short_name: 'RupeeSense',
                description: 'Smart Personal Finance and Expense Analyzer',
                theme_color: '#003820',
                background_color: '#F7FAF8',
                display: 'standalone',
                orientation: 'portrait',
                start_url: '/RupeeSenseML/',
                scope: '/RupeeSenseML/',
                icons: [{
                        src: '/RupeeSenseML/pwa-192x192.png',
                        sizes: '192x192',
                        type: 'image/png'
                    },
                    {
                        src: '/RupeeSenseML/pwa-512x512.png',
                        sizes: '512x512',
                        type: 'image/png'
                    }
                ]
            }
        })
    ],
    base: '/RupeeSenseML/',
})