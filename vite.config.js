import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' sayesinde proje hem Netlify/Vercel'de hem de
// GitHub Pages'in alt klasör adresinde (kullanici.github.io/repo-adi) çalışır.
export default defineConfig({
  plugins: [react()],
  base: './',
})
