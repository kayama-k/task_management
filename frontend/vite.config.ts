import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // /api への呼び出しを Spring Boot へ中継する(バックエンドにCORS設定は不要になる)。
    proxy: { '/api': 'http://localhost:8080' },
  },
})
