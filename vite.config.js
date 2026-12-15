import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: { cnpj: 'index.html', nfse: 'calculadora-nfse.html' },
    },
  },
})
