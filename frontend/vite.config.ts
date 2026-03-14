import react from '@vitejs/plugin-react'
import { copyFileSync, renameSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

// Vercel serves a built index.html before any rewrite runs, so the landing page has to be
// that file. The app moves to app.html and every other path is rewritten to it (see vercel.json).
const landingAtRoot = (landing: string): Plugin => {
  let outDir = 'dist'
  return {
    name: 'landing-at-root',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      renameSync(resolve(outDir, 'index.html'), resolve(outDir, 'app.html'))
      copyFileSync(resolve(outDir, landing), resolve(outDir, 'index.html'))
    },
  }
}

// The standard public pages are static siblings of the landing (public/landing/<page>.html).
// vercel.json and nginx.conf map the clean URLs in production; this does the same for the dev server.
const STATIC_PAGES = new Set(['/explore', '/pricing', '/docs', '/about', '/contact'])
const staticPagesInDev = (): Plugin => ({
  name: 'static-pages-in-dev',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const path = req.url?.split('?')[0]
      if (path && STATIC_PAGES.has(path)) req.url = `/landing${path}.html`
      next()
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticPagesInDev(), landingAtRoot('landing/index.html')],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
