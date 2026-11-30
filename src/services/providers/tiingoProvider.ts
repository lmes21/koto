import { STOCK_CATALOG, type CatalogItem } from '../../data/catalog'
import type { PricePoint, Stock } from '../../types/stock'
import type { StockProvider } from './types'

// Tiingo no permite llamadas desde el navegador (CORS), así que pasamos por
// nuestro propio endpoint del mismo origen. Ver server/tiingoProxy.ts.
const PROXY_URL = '/api/tiingo'
const CACHE_TTL_MS = 10 * 60 * 1000
const LATEST_WINDOW_DAYS = 10
const SYMBOL_PATTERN = /^[A-Za-z]{1,6}(-[A-Za-z]{1,2})?$/

interface TiingoRow {
  date: string
  close: number
  adjClose: number
}

function isTiingoRow(value: unknown): value is TiingoRow {
  if (typeof value !== 'object' || value === null) return false
  const row = value as Record<string, unknown>
  return (
    typeof row.date === 'string' &&
    typeof row.close === 'number' &&
    typeof row.adjClose === 'number'
  )
}

function isoDaysAgo(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.toISOString().slice(0, 10)
}

function toStock(item: CatalogItem, rows: TiingoRow[]): Stock | null {
  const last = rows[rows.length - 1]
  const previous = rows[rows.length - 2]
  if (!last || !previous) return null

  const change = last.close - previous.close
  return {
    symbol: item.symbol,
    name: item.name,
    sector: item.sector,
    price: last.close,
    change,
    changePercent: (change / previous.close) * 100,
  }
}

export function createTiingoProvider(token: string): StockProvider {
  // La caché vive dentro del proveedor: al desconectar, se descarta con él.
  const cache = new Map<string, { expires: number; rows: TiingoRow[] }>()

  async function fetchRows(symbol: string, days: number): Promise<TiingoRow[]> {
    if (!SYMBOL_PATTERN.test(symbol)) throw new Error('Símbolo no válido')

    const startDate = isoDaysAgo(days)
    const key = `${symbol.toUpperCase()}:${startDate}`
    const cached = cache.get(key)
    if (cached && cached.expires > Date.now()) return cached.rows

    const url = `${PROXY_URL}?symbol=${encodeURIComponent(symbol)}&startDate=${startDate}`

    let response: Response
    try {
      response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
        credentials: 'omit',
      })
    } catch {
      throw new Error(
        'No se pudo conectar con Tiingo. Revisa tu conexión o inténtalo más tarde.',
      )
    }

    if (response.status === 401 || response.status === 403) {
      throw new Error('Token no válido o sin permisos. Revísalo en Ajustes.')
    }
    if (response.status === 429) {
      throw new Error(
        'Has superado el límite de peticiones de tu plan de Tiingo. Espera un rato y reintenta.',
      )
    }
    if (!response.ok) {
      throw new Error(`Tiingo respondió con un error (${response.status}).`)
    }

    const data: unknown = await response.json()
    if (!Array.isArray(data) || !data.every(isTiingoRow)) {
      throw new Error('Respuesta inesperada de Tiingo.')
    }

    cache.set(key, { expires: Date.now() + CACHE_TTL_MS, rows: data })
    return data
  }

  return {
    kind: 'tiingo',

    async fetchStocks() {
      const settled = await Promise.allSettled(
        STOCK_CATALOG.map(async (item) =>
          toStock(item, await fetchRows(item.symbol, LATEST_WINDOW_DAYS)),
        ),
      )

      const stocks = settled.flatMap((result) =>
        result.status === 'fulfilled' && result.value ? [result.value] : [],
      )

      if (stocks.length === 0) {
        const failure = settled.find((result) => result.status === 'rejected')
        throw failure?.status === 'rejected'
          ? failure.reason
          : new Error('Tiingo no devolvió datos.')
      }
      return stocks
    },

    async fetchStock(symbol) {
      const item = STOCK_CATALOG.find(
        (entry) => entry.symbol === symbol.toUpperCase(),
      )
      if (!item) return null
      return toStock(item, await fetchRows(item.symbol, LATEST_WINDOW_DAYS))
    },

    async fetchHistory(symbol, days): Promise<PricePoint[]> {
      const rows = await fetchRows(symbol, days)
      // adjClose: precio ajustado por splits y dividendos, sin saltos falsos
      return rows.map((row) => ({
        date: row.date.slice(0, 10),
        close: Number(row.adjClose.toFixed(2)),
      }))
    },
  }
}