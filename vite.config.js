import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: kökten yayında '/' (Vercel/Netlify), GitHub Pages için VITE_BASE ile override edilir.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  server: {
    host: true,
    port: 5174,
    strictPort: true,
  },
})
