import type { IncomingMessage, ServerResponse } from 'node:http'
import { defineConfig, type Plugin } from 'vite'
import { handleTiingoProxy } from './server/tiingoProxy.js'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// En desarrollo (y en `vite preview`) sirve /api/tiingo con la misma lógica
// que la función de Vercel en producción.
async function tiingoMiddleware(
  req: IncomingMessage & { originalUrl?: string },
  res: ServerResponse,
) {
  try {
    const headers = new Headers()
    for (const [key, value] of Object.entries(req.headers)) {
      if (typeof value === 'string') headers.set(key, value)
    }

    const request = new Request(
      `http://localhost${req.originalUrl ?? '/api/tiingo'}`,
      { method: req.method, headers },
    )

    const response = await handleTiingoProxy(request)
    res.statusCode = response.status
    response.headers.forEach((value, key) => res.setHeader(key, value))
    res.end(await response.text())
  } catch {
    res.statusCode = 500
    res.end()
  }
}

function tiingoProxyDev(): Plugin {
  return {
    name: 'koto-tiingo-proxy',
    configureServer(server) {
      server.middlewares.use('/api/tiingo', tiingoMiddleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/tiingo', tiingoMiddleware)
    },
  }
}
export default defineConfig({
  plugins: [react(), tailwindcss(), tiingoProxyDev()],
})
