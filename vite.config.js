import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path is set for GitHub Pages project sites (https://<user>.github.io/nbd-bazar/).
// The app uses HashRouter, so deep links never 404 on static hosting.
export default defineConfig({
  base: '/nbd-bazar/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1200,
  },
})
