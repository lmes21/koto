export interface DayStats {
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface Stock {
  symbol: string
  name: string
  sector: string
  price: number
  change: number
  changePercent: number
  spark?: number[]
  stats?: DayStats
}

export interface PricePoint {
  date: string
  close: number
}

export type Trend = 'all' | 'up' | 'down'