import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { demoProvider } from '../services/providers/demoProvider'
import { createTiingoProvider } from '../services/providers/tiingoProvider'
import { clearToken, loadToken, saveToken } from '../services/tokenStorage'
import { DataSourceContext } from './dataSourceContext'

export function DataSourceProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState(loadToken)

  const provider = useMemo(
    () => (saved ? createTiingoProvider(saved.token) : demoProvider),
    [saved],
  )

  const connect = useCallback((token: string, remember: boolean) => {
    saveToken(token, remember)
    setSaved({ token, remembered: remember })
  }, [])

  const disconnect = useCallback(() => {
    clearToken()
    setSaved(null)
  }, [])

  const value = useMemo(
    () => ({
      provider,
      isRemembered: saved?.remembered ?? false,
      connect,
      disconnect,
    }),
    [provider, saved, connect, disconnect],
  )

  return (
    <DataSourceContext.Provider value={value}>
      {children}
    </DataSourceContext.Provider>
  )
}