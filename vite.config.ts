import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { msw } from 'msw/vite'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  // Dev server only: serves mockServiceWorker.js, so it is neither committed nor deployed.
  plugins: [react(), { ...msw({ mode: 'worker-only' }), apply: 'serve' }],
  resolve: {
    // Keep in sync with `paths` in tsconfig.app.json.
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    restoreMocks: true,
    env: {
      VITE_API_URL: 'http://localhost:3000/api',
    },
  },
})
