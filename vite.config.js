import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const contentPath = fileURLToPath(new URL('./src/content.json', import.meta.url))

// Lets the local editor at /dev write src/content.json. Only exists in `npm run dev`.
const localEditor = () => ({
  name: 'local-editor',
  configureServer(server) {
    server.middlewares.use('/api/save-content', (req, res, next) => {
      if (req.method !== 'POST') return next()
      let body = ''
      req.on('data', (chunk) => { body += chunk })
      req.on('end', () => {
        try {
          fs.writeFileSync(contentPath, `${JSON.stringify(JSON.parse(body), null, 2)}\n`)
          res.statusCode = 200
        } catch {
          res.statusCode = 500
        }
        res.end()
      })
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localEditor()],
  build: { target: 'es2022' },
})
