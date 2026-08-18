import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    host: '0.0.0.0',
    port: process.env.PORT || 5173,
    allowedHosts: true,

    proxy: {
<<<<<<< HEAD
      "/api": {
        target: "https://e-commerce-1-l2lo.onrender.com",
=======
      '/api': {
        target: 'https://e-commerce-1-l2lo.onrender.com',
>>>>>>> 7f9f7c81ed1a210be725f53cc06e0d0580a0ea76
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
