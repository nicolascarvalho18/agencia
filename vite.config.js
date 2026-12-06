import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "upgrade-insecure-requests"
].join('; ')

const cspNoBuild = {
  name: 'csp-no-build',
  apply: 'build',
  transformIndexHtml(html) {
    return html.replace(
      '<meta charset="utf-8">',
      `<meta charset="utf-8">\n  <meta http-equiv="Content-Security-Policy" content="${CSP}">`
    )
  }
}

export default defineConfig({
  plugins: [vue(), cspNoBuild],
  base: './',
  build: { sourcemap: false }
})
