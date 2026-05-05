import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/ex342-visual-guide/',
  plugins: [react()],
})
