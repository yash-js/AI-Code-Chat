import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './renderer')
    }
  },
  base: './',
  build: {
    outDir: 'dist/renderer'
  },
  server: {
    port: 5173
  },
  root: 'renderer'
})
