// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createTiingoProvider } from './tiingoProvider'

const TOKEN = 'a1b2c3d4e5'.repeat(4)

const rows = [
  { date: '2026-11-25T00:00:00.000Z', close: 100, adjClose: 100 },
  { date: '2026-11-26T00:00:00.000Z', close: 110, adjClose: 110 },
]

interface FakeResponse {
  body: unknown
  status?: number
}

// Cada llamada devuelve una Response nueva: el cuerpo solo se puede leer una vez.
function stubFetch(handler: (url: string) => FakeResponse) {
  const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const { body, status = 200 } = handler(String(input))
    return new Response(JSON.stringify(body), { status })
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

function requestedSymbols(fetchMock: ReturnType<typeof stubFetch>) {
  return fetchMock.mock.calls.map(([url]) =>
    new URL(String(url), 'http://localhost').searchParams.get('symbol'),
  )
}

beforeEach(() => sessionStorage.clear())
afterEach(() => vi.unstubAllGlobals())

describe('tiingoProvider.fetchStocks', () => {
  it('pide solo los símbolos indicados y conserva su orden', async () => {
    const fetchMock = stubFetch(() => ({ body: rows }))

    const stocks = await createTiingoProvider(TOKEN).fetchStocks(['NVDA', 'AAPL'])

    expect(requestedSymbols(fetchMock).sort()).toEqual(['AAPL', 'NVDA'])
    expect(stocks.map((stock) => stock.symbol)).toEqual(['NVDA', 'AAPL'])
  })

  it('no hace ninguna petición si la lista está vacía', async () => {
    const fetchMock = stubFetch(() => ({ body: rows }))

    await expect(createTiingoProvider(TOKEN).fetchStocks([])).resolves.toEqual([])
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('ignora símbolos que no están en el catálogo', async () => {
    const fetchMock = stubFetch(() => ({ body: rows }))

    await createTiingoProvider(TOKEN).fetchStocks(['NVDA', 'ZZZZ'])

    expect(requestedSymbols(fetchMock)).toEqual(['NVDA'])
  })

  it('no repite peticiones tras recargar la página (caché en sessionStorage)', async () => {
    const fetchMock = stubFetch(() => ({ body: rows }))

    await createTiingoProvider(TOKEN).fetchStocks(['NVDA'])
    // Un proveedor nuevo equivale a recargar la página: la memoria se pierde.
    await createTiingoProvider(TOKEN).fetchStocks(['NVDA'])

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('comparte la petición si se pide lo mismo a la vez', async () => {
    const fetchMock = stubFetch(() => ({ body: rows }))
    const provider = createTiingoProvider(TOKEN)

    await Promise.all([
      provider.fetchStocks(['NVDA']),
      provider.fetchStocks(['NVDA']),
    ])

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('devuelve las que sí cargan si alguna falla', async () => {
    stubFetch((url) =>
      url.includes('symbol=AAPL') ? { body: {}, status: 500 } : { body: rows },
    )

    const stocks = await createTiingoProvider(TOKEN).fetchStocks(['NVDA', 'AAPL'])

    expect(stocks.map((stock) => stock.symbol)).toEqual(['NVDA'])
  })

  it('lanza el error si fallan todas', async () => {
    stubFetch(() => ({ body: { detail: 'Invalid token' }, status: 401 }))

    await expect(
      createTiingoProvider(TOKEN).fetchStocks(['NVDA', 'AAPL']),
    ).rejects.toThrow('Token no válido')
  })

  it('nunca guarda el token en la caché', async () => {
    stubFetch(() => ({ body: rows }))

    await createTiingoProvider(TOKEN).fetchStocks(['NVDA'])

    const stored = Object.keys(sessionStorage)
      .map((key) => `${key}=${sessionStorage.getItem(key)}`)
      .join('\n')
    expect(stored).toContain('koto:rows:')
    expect(stored).not.toContain(TOKEN)
  })
})