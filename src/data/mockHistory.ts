import type { DayStats, PricePoint, Stock } from '../types/stock'

export type TimeRange = '1S' | '1M' | '3M' | '1A'

export const RANGE_DAYS: Record<TimeRange, number> = {
  '1S': 7,
  '1M': 30,
  '3M': 90,
  '1A': 365,
}

function hash(text: string): number {
  let h = 0
  for (const char of text) h = (h * 31 + char.charCodeAt(0)) >>> 0
  return h
}

function seededRandom(seed: number) {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
}

const round = (value: number) => Number(value.toFixed(2))

export function getMockHistory(
  symbol: string,
  currentPrice: number,
  days: number,
): PricePoint[] {
  const random = seededRandom(hash(symbol))
  const points: PricePoint[] = []
  const today = new Date()
  let price = currentPrice

  for (let i = 0; i < days; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)
    points.push({
      date: date.toISOString().slice(0, 10),
      close: Number(price.toFixed(2)),
    })
    price = price * (1 + (random() - 0.5) * 0.04)
  }

  return points.reverse()
}

// Los últimos cierres para el mini gráfico de las tarjetas.
export function getMockSpark(
  symbol: string,
  currentPrice: number,
  points = 10,
): number[] {
  return getMockHistory(symbol, currentPrice, points).map((point) => point.close)
}

// Datos del día de ejemplo, estables para cada símbolo.
export function getMockStats(stock: Stock): DayStats {
  const random = seededRandom(hash(`${stock.symbol}:stats`))
  const open = stock.price - stock.change

  return {
    open: round(open),
    close: stock.price,
    high: round(Math.max(open, stock.price) * (1 + random() * 0.01)),
    low: round(Math.min(open, stock.price) * (1 - random() * 0.01)),
    volume: Math.round(15_000_000 + random() * 75_000_000),
  }
}