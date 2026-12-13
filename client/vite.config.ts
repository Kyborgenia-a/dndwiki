import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The production build is written into the API project's wwwroot (one level up),
// so ASP.NET Core serves the UI and the API from one address.
const apiWwwroot = '../wwwroot'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // In development the UI and the API look like one site, so the refresh-token cookie
    // (SameSite=Strict, Path=/api/auth) works without CORS.
    proxy: {
      '/api': { target: 'https://localhost:7135', changeOrigin: true, secure: false },
      '/openapi': { target: 'https://localhost:7135', changeOrigin: true, secure: false },
    },
  },
  build: {
    outDir: apiWwwroot,
    emptyOutDir: true,
  },
})
