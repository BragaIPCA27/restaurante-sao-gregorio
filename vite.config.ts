import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Site com três páginas: cada página tem o seu próprio ficheiro HTML.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        inicio: resolve(import.meta.dirname, 'index.html'),
        ementa: resolve(import.meta.dirname, 'ementa.html'),
        contactos: resolve(import.meta.dirname, 'contactos.html'),
      },
    },
  },
})
