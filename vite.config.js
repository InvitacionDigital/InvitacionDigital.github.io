import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import invitaciones from './plugin/invitaciones.js'

export default defineConfig({
  plugins: [react(), invitaciones()],
  build: {
    rollupOptions: {
      input: { landing: 'index.html', invitacion: 'invitacion.html' },
      // Nombres fijos (sin hash): si el navegador tiene cacheado el HTML de una versión
      // anterior, igual encuentra los archivos y la página no queda en blanco.
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
})
