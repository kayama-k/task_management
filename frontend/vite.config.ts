import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // ポートは固定。塞がっていても別の番号に移らず、起動を失敗させる。
    port: 5173,
    strictPort: true,
    // /api への呼び出しを Spring Boot へ中継する(バックエンドにCORS設定は不要になる)。
    proxy: { '/api': 'http://localhost:8080' },
  },
})
