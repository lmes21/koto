import { afterEach, describe, expect, it, vi } from 'vitest'
import { handleTiingoProxy } from './tiingoProxy'

const TOKEN = 'a1b2c3d4e5'.repeat(4)
const validQuery = 'symbol=AAPL&startDate=2026-11-01'

function makeRequest(
  query: string,
  options: { method?: string; authorization?: string | null } = {},
): Request {
  const headers = new Headers()
  const authorization =
    options.authorization === undefined
      ? `Bearer ${TOKEN}`
      : options.authorization
  if (authorization !== null) headers.set('Authorization', authorization)

  return new Request(`http://localhost/api/tiingo?${query}`, {
    method: options.method ?? 'GET',
    headers,
  })
}

function stubFetch(result: Response | Error) {
  const fetchMock = vi.fn()
  if (result instanceof Error) fetchMock.mockRejectedValue(result)
  else fetchMock.mockResolvedValue(result)
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('handleTiingoProxy', () => {
  it('solo acepta peticiones GET', async () => {
    const fetchMock = stubFetch(new Response('[]'))
    const response = await handleTiingoProxy(
      makeRequest(validQuery, { method: 'POST' }),
    )

    expect(response.status).toBe(405)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rechaza símbolos y fechas no válidos sin llamar a Tiingo', async () => {
    const fetchMock = stubFetch(new Response('[]'))
    const badSymbol = await handleTiingoProxy(
      makeRequest('symbol=..%2Fadmin&startDate=2026-11-01'),
    )
    const badDate = await handleTiingoProxy(
      makeRequest('symbol=AAPL&startDate=ayer'),
    )

    expect(badSymbol.status).toBe(400)
    expect(badDate.status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('exige un token con formato válido en la cabecera', async () => {
    const fetchMock = stubFetch(new Response('[]'))
    const missing = await handleTiingoProxy(
      makeRequest(validQuery, { authorization: null }),
    )
    const malformed = await handleTiingoProxy(
      makeRequest(validQuery, { authorization: 'Bearer corto' }),
    )

    expect(missing.status).toBe(401)
    expect(malformed.status).toBe(401)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('reenvía solo a api.tiingo.com con los datos validados', async () => {
    const fetchMock = stubFetch(new Response('[]', { status: 200 }))
    const response = await handleTiingoProxy(makeRequest(validQuery))

    const target = new URL(String(fetchMock.mock.calls[0][0]))
    expect(target.host).toBe('api.tiingo.com')
    expect(target.pathname).toBe('/tiingo/daily/AAPL/prices')
    expect(target.searchParams.get('startDate')).toBe('2026-11-01')
    expect(response.status).toBe(200)
  })

  it('impide que las respuestas se guarden en cachés', async () => {
    stubFetch(new Response('[]', { status: 200 }))
    const response = await handleTiingoProxy(makeRequest(validQuery))

    expect(response.headers.get('cache-control')).toBe('private, no-store')
  })

  it('transmite el estado de error de Tiingo, como el 429', async () => {
    stubFetch(new Response('{}', { status: 429 }))
    const response = await handleTiingoProxy(makeRequest(validQuery))

    expect(response.status).toBe(429)
  })

  it('devuelve 502 sin revelar el token si Tiingo no responde', async () => {
    stubFetch(new Error(`fallo con ${TOKEN}`))
    const response = await handleTiingoProxy(makeRequest(validQuery))
    const body = await response.text()

    expect(response.status).toBe(502)
    expect(body).not.toContain(TOKEN)
  })
})