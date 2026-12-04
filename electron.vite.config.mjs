import { defineConfig } from 'electron-vite'
import react from '@vitejs/plugin-react'

const PROD_CSP = "default-src 'self'; script-src 'self'"
// Vite 开发模式需要内联脚本（React Fast Refresh）、内联样式和 HMR 的 ws 连接
const DEV_CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self' ws:"

export default defineConfig({
  main: {},
  preload: {},
  renderer: {
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            const normalized = id.replaceAll('\\', '/')
            if (!normalized.includes('node_modules/')) return
            if (normalized.includes('react-router') || normalized.includes('@remix-run')) return 'router'
            if (
              normalized.includes('/react-dom/') ||
              normalized.includes('/react/') ||
              normalized.includes('/scheduler/')
            ) return 'react'
          }
        }
      }
    },
    plugins: [
      react(),
      {
        name: 'dev-csp',
        transformIndexHtml: {
          order: 'pre',
          handler(html, ctx) {
            return ctx.server ? html.replaceAll(PROD_CSP, DEV_CSP) : html
          }
        }
      }
    ]
  }
})
