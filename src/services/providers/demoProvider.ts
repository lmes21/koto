import {
  getMockHistory,
  getMockSpark,
  getMockStats,
} from '../../data/mockHistory'
import { mockStocks } from '../../data/mockStocks'
import type { Stock } from '../../types/stock'
import type { StockProvider } from './types'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function enrich(stock: Stock): Stock {
  return {
    ...stock,
    spark: getMockSpark(stock.symbol, stock.price),
    stats: getMockStats(stock),
  }
}

export const demoProvider: StockProvider = {
  kind: 'demo',

  async fetchStocks(symbols) {
    await delay(700)
    return symbols.flatMap((symbol) => {
      const stock = mockStocks.find((item) => item.symbol === symbol.toUpperCase())
      return stock ? [enrich(stock)] : []
    })
  },

  async fetchStock(symbol) {
    await delay(400)
    const stock = mockStocks.find((item) => item.symbol === symbol.toUpperCase())
    return stock ? enrich(stock) : null
  },

  async fetchHistory(symbol, days) {
    await delay(500)
    const stock = mockStocks.find((item) => item.symbol === symbol.toUpperCase())
    if (!stock) throw new Error(`No hay datos para ${symbol}`)
    return getMockHistory(stock.symbol, stock.price, days)
  },
}