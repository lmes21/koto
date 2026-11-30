import { getMockHistory } from '../../data/mockHistory'
import { mockStocks } from '../../data/mockStocks'
import type { StockProvider } from './types'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const demoProvider: StockProvider = {
  kind: 'demo',

  async fetchStocks(symbols) {
    await delay(700)
    return symbols.flatMap((symbol) => {
      const stock = mockStocks.find((item) => item.symbol === symbol.toUpperCase())
      return stock ? [stock] : []
    })
  },

  async fetchStock(symbol) {
    await delay(400)
    return (
      mockStocks.find((stock) => stock.symbol === symbol.toUpperCase()) ?? null
    )
  },

  async fetchHistory(symbol, days) {
    await delay(500)
    const stock = mockStocks.find((item) => item.symbol === symbol.toUpperCase())
    if (!stock) throw new Error(`No hay datos para ${symbol}`)
    return getMockHistory(stock.symbol, stock.price, days)
  },
}