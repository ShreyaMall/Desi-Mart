import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    proxy: {
      // Development mein /api se shuru hone wali saari requests
      // automatically Laravel server (8000) ko bhej di jayengi
      // Isse browser mein CORS errors nahi aayenge
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})

