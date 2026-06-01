import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        VitePWA({
            registerType: "autoUpdate",
            includeAssets: ["favicon.ico", "icons.svg", "pwa-icon.png"],
            manifest: {
                name: "Mi aplicacion de tareas",
                short_name: "todo app",
                description: "Mi segunda practica de pwa",
                theme_color: "#0f0f0f",
                background_color: "#0f0f0f",
                display: "standalone",
                start_url: "/",
                scope: "/",
                orientation: "portrait",
                icons: [
                    { src: "pwa-icon.png", sizes: "192x192", type: "image/png" },
                    { src: "pwa-icon.png", sizes: "512x512", type: "image/png" }
                ]
            }
        })
    ]
})