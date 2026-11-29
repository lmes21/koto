import { getMockHistory } from '../data/mockHistory'
import { mockStocks } from '../data/mockStocks'
import type { PricePoint, Stock } from '../types/stock'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function fetchStocks(): Promise<Stock[]> {
  await delay(700)
  return mockStocks
}

export async function fetchStock(symbol: string): Promise<Stock | null> {
  await delay(400)
  return (
    mockStocks.find((stock) => stock.symbol === symbol.toUpperCase()) ?? null
  )
}

export async function fetchHistory(
  symbol: string,
  days: number,
): Promise<PricePoint[]> {
  await delay(500)
  const stock = mockStocks.find((item) => item.symbol === symbol.toUpperCase())
  if (!stock) throw new Error(`No hay datos para ${symbol}`)
  return getMockHistory(stock.symbol, stock.price, days)
}