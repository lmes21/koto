// Convierte un símbolo en un tono (0-359) estable: la misma acción siempre
// tiene el mismo color.
export function hueFromSymbol(symbol: string): number {
  let hash = 0
  for (const char of symbol.toUpperCase()) {
    hash = (hash * 31 + char.charCodeAt(0)) % 360
  }
  return hash
}