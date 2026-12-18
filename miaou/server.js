import http from 'node:http'
import { readFile } from 'node:fs/promises'

const root = new URL('./dist/', import.meta.url)
const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', jpg: 'image/jpeg', png: 'image/png' }

http.createServer(async (request, response) => {
  const path = request.url.split('?')[0]
  const asset = /^\/assets\/[\w.-]+$/.test(path)
  const route = /^\/(?:index\.html|favoris|chats\/[\w%-]+)?\/?$/.test(path)
  if (!asset && !route) {
    response.writeHead(404).end()
    return
  }
  const file = asset ? path.slice(1) : 'index.html'
  try {
    const body = await readFile(new URL(file, root))
    const extension = file.split('.').pop()
    response.writeHead(200, { 'Content-Type': types[extension] || 'application/octet-stream' }).end(body)
  } catch {
    response.writeHead(404).end()
  }
}).listen(process.env.PORT || 3000)
