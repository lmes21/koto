import type { PricePoint, Stock } from '../../types/stock'

export type ProviderKind = 'demo' | 'tiingo'

export interface StockProvider {
  kind: ProviderKind
  fetchStocks(): Promise<Stock[]>
  fetchStock(symbol: string): Promise<Stock | null>
  fetchHistory(symbol: string, days: number): Promise<PricePoint[]>
}