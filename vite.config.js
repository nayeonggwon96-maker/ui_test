import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages 저장소 이름(ui_test)을 base 경로로 사용
export default defineConfig({
  plugins: [react()],
  base: '/ui_test/',
})
