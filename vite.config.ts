import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // 用相对路径打包，这样部署到 GitHub Pages 子路径或任意静态托管都能正常工作
  base: './',
})
