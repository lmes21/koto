import type { Stock } from '../types/stock'

export type CatalogItem = Pick<Stock, 'symbol' | 'name' | 'sector'>

export const STOCK_CATALOG: CatalogItem[] = [
  { symbol: 'NVDA', name: 'NVIDIA', sector: 'Tecnología' },
  { symbol: 'AMD', name: 'Advanced Micro Devices', sector: 'Tecnología' },
  { symbol: 'AAPL', name: 'Apple', sector: 'Tecnología' },
  { symbol: 'MSFT', name: 'Microsoft', sector: 'Tecnología' },
  { symbol: 'ANT', name: 'Anthropic', sector: 'Tecnología' },
  { symbol: 'AVGO', name: 'Broadcom', sector: 'Tecnología' },
  { symbol: 'ORCL', name: 'Oracle', sector: 'Tecnología' },
  { symbol: 'PLTR', name: 'Palantir', sector: 'Tecnología' },
  { symbol: 'GOOGL', name: 'Alphabet', sector: 'Comunicaciones' },
  { symbol: 'META', name: 'Meta Platforms', sector: 'Comunicaciones' },
  { symbol: 'NFLX', name: 'Netflix', sector: 'Comunicaciones' },
  { symbol: 'DIS', name: 'Walt Disney', sector: 'Comunicaciones' },
  { symbol: 'AMZN', name: 'Amazon', sector: 'Consumo' },
  { symbol: 'TSLA', name: 'Tesla', sector: 'Consumo' },
  { symbol: 'UBER', name: 'Uber', sector: 'Consumo' },
  { symbol: 'WMT', name: 'Walmart', sector: 'Consumo' },
  { symbol: 'COST', name: 'Costco', sector: 'Consumo' },
  { symbol: 'KO', name: 'Coca-Cola', sector: 'Consumo' },
  { symbol: 'JPM', name: 'JPMorgan Chase', sector: 'Finanzas' },
  { symbol: 'V', name: 'Visa', sector: 'Finanzas' },
  { symbol: 'MA', name: 'Mastercard', sector: 'Finanzas' },
  { symbol: 'COIN', name: 'Coinbase', sector: 'Finanzas' },
  { symbol: 'XOM', name: 'Exxon Mobil', sector: 'Energía' },
  { symbol: 'LLY', name: 'Eli Lilly', sector: 'Salud' },
]