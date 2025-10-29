import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const IN_DOCKER = !!process.env.IN_DOCKER
const apiTarget = IN_DOCKER ? 'http://host.docker.internal:5050' : 'http://127.0.0.1:5050'

export default defineConfig({
  plugins: [react()],
  server: {
    // expose dev server when running in container
    host: IN_DOCKER ? '0.0.0.0' : undefined,
    proxy: {
      '/api': {
        target: apiTarget,
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '/api')
      }
    }
  }
})