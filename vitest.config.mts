import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Next.js builds the app; Vite is only used here to run the unit tests.
export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom', setupFiles: './src/test/setup.ts' },
})
