import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')
  const processEnv = (
    globalThis as typeof globalThis & {
      process?: { env?: Record<string, string | undefined> }
    }
  ).process?.env

  if (!env.VITE_API_BASE_URL && !processEnv?.VITE_API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL is required. Set it before running or building the app.')
  }

  return {
    plugins: [react()],
    server: {
      port: 3000,
    },
  }
})
