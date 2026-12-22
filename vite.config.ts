import { readFileSync, existsSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const securityHeaders = {
  'Content-Security-Policy':
    "default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' ws: wss:; form-action 'self'; frame-ancestors 'none'",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
}

function previewCacheHeaders(): Plugin {
  return {
    name: 'preview-cache-headers',
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = new URL(request.originalUrl ?? '/', 'http://localhost').pathname
        if (pathname === '/audit/' || pathname === '/audit') request.url = '/audit/index.html'
        else if (pathname !== '/' && !existsSync('dist' + pathname)) {
          response.statusCode = 404
          response.setHeader('Content-Type', 'text/html; charset=utf-8')
          response.end(readFileSync('dist/404.html'))
          return
        }
        const cacheControl = pathname.startsWith('/assets/')
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=0, must-revalidate'

        response.setHeader('Cache-Control', cacheControl)
        next()
      })
    },
  }
}

// Le preamble React Refresh est injecté en <script> inline par @vitejs/plugin-react.
const devHeaders = {
  ...securityHeaders,
  'Content-Security-Policy': securityHeaders['Content-Security-Policy'].replace(
    "script-src 'self'",
    "script-src 'self' 'unsafe-inline'",
  ),
}

export default defineConfig({
  plugins: [react(), previewCacheHeaders()],
  server: {
    port: 5191,
    allowedHosts: ['localhost', '.trycloudflare.com'],
    headers: devHeaders,
  },
  preview: { headers: securityHeaders },
})
