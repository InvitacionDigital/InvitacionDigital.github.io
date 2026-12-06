import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import invitaciones from './plugin/invitaciones.js'

export default defineConfig({
  plugins: [react(), invitaciones()],
  build: {
    rollupOptions: {
      input: { landing: 'index.html', invitacion: 'invitacion.html' },
    },
  },
})
