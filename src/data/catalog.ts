import type { Stock } from '../types/stock'

export type CatalogItem = Pick<Stock, 'symbol' | 'name' | 'sector'>

export const STOCK_CATALOG: CatalogItem[] = [
  { symbol: 'NVDA', name: 'NVIDIA', sector: 'Tecnología' },
  { symbol: 'AMD', name: 'Advanced Micro Devices', sector: 'Tecnología' },
  { symbol: 'AAPL', name: 'Apple', sector: 'Tecnología' },
  { symbol: 'MSFT', name: 'Microsoft', sector: 'Tecnología' },
  { symbol: 'GOOGL', name: 'Alphabet', sector: 'Comunicaciones' },
  { symbol: 'META', name: 'Meta Platforms', sector: 'Comunicaciones' },
  { symbol: 'AMZN', name: 'Amazon', sector: 'Consumo' },
  { symbol: 'TSLA', name: 'Tesla', sector: 'Consumo' },
  { symbol: 'JPM', name: 'JPMorgan Chase', sector: 'Finanzas' },
  { symbol: 'XOM', name: 'Exxon Mobil', sector: 'Energía' },
]