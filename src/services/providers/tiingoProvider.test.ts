import { afterEach, describe, expect, it, vi } from 'vitest'
import { createTiingoProvider } from './tiingoProvider'

const TOKEN = 'a1b2c3d4e5'.repeat(4)

const rows = [
  { date: '2026-11-25T00:00:00.000Z', close: 100, adjClose: 100 },
  { date: '2026-11-26T00:00:00.000Z', close: 110, adjClose: 110 },
]

function stubFetch(body: unknown, status = 200) {
  const fetchMock = vi
    .fn()
    .mockResolvedValue(new Response(JSON.stringify(body), { status }))
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('tiingoProvider', () => {
  it('envía el token a nuestro proxy en la cabecera y nunca en la URL', async () => {
    const fetchMock = stubFetch(rows)
    await createTiingoProvider(TOKEN).fetchHistory('NVDA', 30)

    const [url, options] = fetchMock.mock.calls[0]
    expect(String(url)).toMatch(/^\/api\/tiingo\?/)
    expect(String(url)).not.toContain('api.tiingo.com')
    expect(String(url)).not.toContain(TOKEN)
    expect(options.headers.Authorization).toBe(`Bearer ${TOKEN}`)
  })

  it('rechaza símbolos no válidos sin hacer ninguna petición', async () => {
    const fetchMock = stubFetch(rows)
    const provider = createTiingoProvider(TOKEN)

    await expect(provider.fetchHistory('../admin', 30)).rejects.toThrow(
      'Símbolo no válido',
    )
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('traduce un 401 en un mensaje claro sobre el token', async () => {
    stubFetch({ detail: 'Invalid token' }, 401)

    await expect(
      createTiingoProvider(TOKEN).fetchHistory('NVDA', 30),
    ).rejects.toThrow('Token no válido')
  })

  it('rechaza respuestas con un formato inesperado', async () => {
    stubFetch({ detail: 'algo raro' })

    await expect(
      createTiingoProvider(TOKEN).fetchHistory('NVDA', 30),
    ).rejects.toThrow('Respuesta inesperada')
  })

  it('calcula precio y variación con los dos últimos cierres', async () => {
    stubFetch(rows)
    const stock = await createTiingoProvider(TOKEN).fetchStock('NVDA')

    expect(stock?.price).toBe(110)
    expect(stock?.change).toBe(10)
    expect(stock?.changePercent).toBeCloseTo(10)
  })

  it('incluye apertura, máximo, mínimo y volumen cuando Tiingo los envía', async () => {
    stubFetch([
      {
        date: '2026-11-25T00:00:00.000Z',
        close: 100,
        adjClose: 100,
        open: 99,
        high: 101,
        low: 98,
        volume: 1_000_000,
      },
      {
        date: '2026-11-26T00:00:00.000Z',
        close: 110,
        adjClose: 110,
        open: 104,
        high: 111,
        low: 103,
        volume: 2_500_000,
      },
    ])
    const stock = await createTiingoProvider(TOKEN).fetchStock('NVDA')

    expect(stock?.stats).toEqual({
      open: 104,
      high: 111,
      low: 103,
      close: 110,
      volume: 2_500_000,
    })
    expect(stock?.spark).toEqual([100, 110])
  })

  it('deja las estadísticas sin definir si Tiingo no envía esos campos', async () => {
    stubFetch(rows)
    const stock = await createTiingoProvider(TOKEN).fetchStock('NVDA')

    expect(stock?.stats).toBeUndefined()
    expect(stock?.spark).toEqual([100, 110])
  })
})