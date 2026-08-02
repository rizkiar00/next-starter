import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')

  if (command === 'serve' && !env.VITE_API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL is required in .env.local for the development proxy.')
  }

  return {
    plugins: [react()],
    server: {
      port: 3000,
      proxy: env.VITE_API_BASE_URL
        ? {
            '/api': {
              target: env.VITE_API_BASE_URL,
              changeOrigin: true,
              rewrite: (path) => path.replace(/^\/api/, ''),
            },
          }
        : undefined,
    },
  }
})
