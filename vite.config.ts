import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the game from a folder, so file addresses must be relative.
  base: './',
  plugins: [react()],
  server: {
    // Send API calls to the Worker that `npm run worker` starts.
    proxy: { '/api': 'http://localhost:8787' },
  },
})
