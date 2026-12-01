import { useCallback, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'koto:favorites'

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : []
  } catch {
    return []
  }
}

// Estado compartido: todos los componentes que usan useFavorites ven la misma
// lista, y se actualiza también cuando cambia desde otra pestaña.
let favorites: string[] = loadFavorites()
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

function setFavorites(next: string[]) {
  favorites = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // si el almacenamiento falla, la app sigue funcionando sin guardar
  }
  emit()
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      favorites = loadFavorites()
      emit()
    }
  })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const getSnapshot = () => favorites

export function useFavorites() {
  const current = useSyncExternalStore(subscribe, getSnapshot)

  const isFavorite = useCallback(
    (symbol: string) => current.includes(symbol),
    [current],
  )

  const toggleFavorite = useCallback((symbol: string) => {
    setFavorites(
      favorites.includes(symbol)
        ? favorites.filter((item) => item !== symbol)
        : [...favorites, symbol],
    )
  }, [])

  return { favorites: current, isFavorite, toggleFavorite }
}