import { describe, expect, it } from 'vitest'
import type { Stock } from '../types/stock'
import { filterStocks } from './filterStocks'

const stocks: Stock[] = [
  { symbol: 'NVDA', name: 'NVIDIA', sector: 'Tecnología', price: 142.5, change: 3.1, changePercent: 2.22 },
  { symbol: 'AMD', name: 'Advanced Micro Devices', sector: 'Tecnología', price: 128.4, change: -1.8, changePercent: -1.38 },
  { symbol: 'TSLA', name: 'Tesla', sector: 'Consumo', price: 342.1, change: -8.5, changePercent: -2.42 },
]

const base = { query: '', sector: 'Todos', trend: 'all' } as const

const symbols = (list: Stock[]) => list.map((stock) => stock.symbol)

describe('filterStocks', () => {
  it('devuelve todas las acciones sin filtros', () => {
    expect(symbols(filterStocks(stocks, base))).toEqual(['NVDA', 'AMD', 'TSLA'])
  })

  it('busca por ticker sin distinguir mayúsculas', () => {
    expect(symbols(filterStocks(stocks, { ...base, query: 'nvda' }))).toEqual(['NVDA'])
  })

  it('busca por nombre de empresa', () => {
    expect(symbols(filterStocks(stocks, { ...base, query: 'micro' }))).toEqual(['AMD'])
  })

  it('ignora los espacios alrededor de la búsqueda', () => {
    expect(symbols(filterStocks(stocks, { ...base, query: '  tesla ' }))).toEqual(['TSLA'])
  })

  it('filtra por sector', () => {
    expect(symbols(filterStocks(stocks, { ...base, sector: 'Consumo' }))).toEqual(['TSLA'])
  })

  it('filtra las que suben', () => {
    expect(symbols(filterStocks(stocks, { ...base, trend: 'up' }))).toEqual(['NVDA'])
  })

  it('filtra las que bajan', () => {
    expect(symbols(filterStocks(stocks, { ...base, trend: 'down' }))).toEqual(['AMD', 'TSLA'])
  })

  it('combina sector y tendencia', () => {
    expect(
      symbols(filterStocks(stocks, { ...base, sector: 'Tecnología', trend: 'down' })),
    ).toEqual(['AMD'])
  })
})