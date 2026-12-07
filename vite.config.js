import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Set BASE_PATH when the site is served from a subfolder, e.g. BASE_PATH=/MediPulse/ for GitHub Pages.
  base: process.env.BASE_PATH || '/',
})
