import { useCallback, useEffect, useState } from 'react'

interface AsyncState<T> {
  data: T | null
  loading: boolean
  error: string | null
}

export function useAsync<T>(load: () => Promise<T>) {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: true,
    error: null,
  })
  const [attempt, setAttempt] = useState(0)
  const [currentLoad, setCurrentLoad] = useState(() => load)

  // Si cambia la función de carga (otra fuente de datos, otro periodo...),
  // descartamos lo anterior y volvemos al estado de carga.
  if (currentLoad !== load) {
    setCurrentLoad(() => load)
    setState({ data: null, loading: true, error: null })
  }

  useEffect(() => {
    let cancelled = false

    load()
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null })
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            data: null,
            loading: false,
            error: err instanceof Error ? err.message : 'Error desconocido',
          })
        }
      })

    return () => {
      cancelled = true
    }
  }, [load, attempt])

  const retry = useCallback(() => {
    setState((current) => ({ ...current, loading: true, error: null }))
    setAttempt((value) => value + 1)
  }, [])

  return { ...state, retry }
}