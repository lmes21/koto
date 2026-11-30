const PREFIX = 'koto:rows:'

// Caché en sessionStorage: sobrevive a recargar la página, pero no al cerrar la
// pestaña. Guarda solo datos de mercado, nunca el token.

export function readCachedRows<T>(
  key: string,
  isRow: (value: unknown) => value is T,
): T[] | null {
  try {
    const raw = sessionStorage.getItem(PREFIX + key)
    if (!raw) return null

    const entry: unknown = JSON.parse(raw)
    if (typeof entry !== 'object' || entry === null) return null

    const { expires, rows } = entry as { expires?: unknown; rows?: unknown }
    if (typeof expires !== 'number' || expires <= Date.now()) return null
    if (!Array.isArray(rows) || !rows.every(isRow)) return null

    return rows
  } catch {
    return null
  }
}

export function writeCachedRows<T>(key: string, rows: T[], ttlMs: number): void {
  try {
    sessionStorage.setItem(
      PREFIX + key,
      JSON.stringify({ expires: Date.now() + ttlMs, rows }),
    )
  } catch {
    // Almacenamiento lleno o no disponible: seguimos sin caché persistente.
  }
}

export function clearRowsCache(): void {
  try {
    Object.keys(sessionStorage)
      .filter((key) => key.startsWith(PREFIX))
      .forEach((key) => sessionStorage.removeItem(key))
  } catch {
    // Sin sessionStorage no hay nada que limpiar.
  }
}