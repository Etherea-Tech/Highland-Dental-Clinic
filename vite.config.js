import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import seoBuild from './scripts/seo-build.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoBuild()],
  server: {
    port: 3000  // Try a different port
  },
})
