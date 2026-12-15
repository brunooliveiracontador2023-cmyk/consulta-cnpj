import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        central: 'index.html',
        cnpj: 'consulta-cnpj.html',
        nfse: 'calculadora-nfse.html',
      },
    },
  },
})
