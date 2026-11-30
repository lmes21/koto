// Proxy mínimo hacia Tiingo. Tiingo no permite llamadas directas desde el
// navegador (no envía cabeceras CORS), así que la web llama a este endpoint
// del mismo origen y él reenvía la petición con el token del propio usuario.
//
// Reglas de seguridad:
// - solo GET, y solo hacia un host fijo (no es un proxy abierto)
// - símbolo, fecha y token se validan con expresiones regulares
// - el token llega por cabecera y NUNCA se registra, guarda ni devuelve
// - las respuestas no se pueden guardar en cachés intermedias

const UPSTREAM = 'https://api.tiingo.com/tiingo/daily'
const SYMBOL_PATTERN = /^[A-Za-z]{1,6}(-[A-Za-z]{1,2})?$/
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const BEARER_PATTERN = /^Bearer ([A-Za-z0-9]{20,64})$/
const TIMEOUT_MS = 8000

const SAFE_HEADERS = {
  'Cache-Control': 'private, no-store',
  'X-Content-Type-Options': 'nosniff',
}

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...SAFE_HEADERS, 'Content-Type': 'application/json' },
  })
}

export async function handleTiingoProxy(request: Request): Promise<Response> {
  if (request.method !== 'GET') {
    return jsonResponse({ error: 'Método no permitido' }, 405)
  }

  const params = new URL(request.url).searchParams
  const symbol = params.get('symbol') ?? ''
  const startDate = params.get('startDate') ?? ''
  if (!SYMBOL_PATTERN.test(symbol) || !DATE_PATTERN.test(startDate)) {
    return jsonResponse({ error: 'Parámetros no válidos' }, 400)
  }

  const token = BEARER_PATTERN.exec(
    request.headers.get('authorization') ?? '',
  )?.[1]
  if (!token) {
    return jsonResponse({ error: 'Token no válido' }, 401)
  }

  // Entre nuestro servidor y Tiingo sí usamos ?token= (la prueba 3 confirmó
  // que funciona). Esa URL no la ve el navegador ni se registra aquí.
  const target = new URL(`${UPSTREAM}/${encodeURIComponent(symbol)}/prices`)
  target.searchParams.set('startDate', startDate)
  target.searchParams.set('token', token)

  try {
    const upstream = await fetch(target, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      redirect: 'error',
    })
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: { ...SAFE_HEADERS, 'Content-Type': 'application/json' },
    })
  } catch {
    // Sin detalles del error: podrían incluir la URL con el token
    return jsonResponse({ error: 'No se pudo contactar con Tiingo' }, 502)
  }
}