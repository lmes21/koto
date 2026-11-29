import { createContext, useContext } from 'react'
import type { StockProvider } from '../services/providers/types'

export interface DataSourceValue {
  provider: StockProvider
  isRemembered: boolean
  connect: (token: string, remember: boolean) => void
  disconnect: () => void
}

export const DataSourceContext = createContext<DataSourceValue | null>(null)

export function useDataSource(): DataSourceValue {
  const value = useContext(DataSourceContext)
  if (!value) {
    throw new Error('useDataSource debe usarse dentro de DataSourceProvider')
  }
  return value
}