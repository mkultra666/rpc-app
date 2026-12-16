/**
 * Vista en celular de la app (versión web).
 *   npm run export:web   → genera dist/
 *   npm run preview      → abre http://localhost:8090/rpc-app/telefono/
 * Sirve dist/ con fallback a index.html (rutas de la app) y la página del celular en /telefono.
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const DIST = path.join(ROOT, 'dist')
const PORT = Number(process.env.PORT || 8090)
const BASE = '/rpc-app' // igual que experiments.baseUrl en app.json
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.ttf': 'font/ttf', '.woff': 'font/woff', '.woff2': 'font/woff2' }

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('Falta dist/. Corré primero: npm run export:web')
  process.exit(1)
}

http.createServer((req, res) => {
  let url = decodeURIComponent((req.url || '/').split('?')[0])
  if (url === '/' || url === '/telefono') { res.writeHead(302, { location: BASE + '/telefono/' }); return res.end() }
  if (url.startsWith(BASE)) url = url.slice(BASE.length) || '/'
  if (url === '/telefono' || url === '/telefono/') {
    res.writeHead(200, { 'content-type': TYPES['.html'] })
    return fs.createReadStream(path.join(ROOT, 'preview', 'telefono.html')).pipe(res)
  }
  let file = path.normalize(path.join(DIST, url))
  if (!file.startsWith(DIST)) { res.writeHead(403); return res.end() }
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(DIST, 'index.html')
  res.writeHead(200, { 'content-type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
}).listen(PORT, () => console.log(`App de RPC en un celular: http://localhost:${PORT}${BASE}/telefono/`))
