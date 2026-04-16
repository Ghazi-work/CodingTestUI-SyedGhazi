import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  server: {
    proxy: {
      '/auth': {
        target: 'https://localhost:44340',
        secure: false,
        changeOrigin: true,
      },
      '/api': {
        target: 'https://localhost:44340',
        secure: false,
        changeOrigin: true,
      },
    },
  },
})
