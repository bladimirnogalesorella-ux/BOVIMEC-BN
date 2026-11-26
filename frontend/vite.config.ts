
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Keep the browser's Host for Django's same-origin validation.
const djangoProxy = { target: 'http://127.0.0.1:8000', changeOrigin: false }

export default defineConfig({
  cacheDir: '.vite-preview',
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: true,
    port: 5174,
    allowedHosts: true,
    proxy: {
      '/api': { ...djangoProxy },
      '/graphql': { ...djangoProxy },
      '/admin': { ...djangoProxy },
    },
  },
})
