import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type PreviewServer, type ViteDevServer } from 'vite'
import { backgroundHandler } from './api/background.ts'

export default defineConfig(({ mode }) => {
  const { UNSPLASH_ACCESS_KEY } = loadEnv(mode, process.cwd(), 'UNSPLASH_')

  function registerBackground(server: ViteDevServer | PreviewServer) {
    server.middlewares.use('/api/background', backgroundHandler(UNSPLASH_ACCESS_KEY))
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'newsletter-background',
        configureServer: registerBackground,
        configurePreviewServer: registerBackground,
      },
    ],
  }
})
