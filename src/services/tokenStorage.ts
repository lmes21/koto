import { clearRowsCache } from './providers/rowsCache'
export const TOKEN_STORAGE_KEY = 'koto:tiingo-token'

export interface SavedToken {
  token: string
  remembered: boolean
}

// Solo letras y números, con una longitud razonable. Así nunca acaban en una
// cabecera HTTP espacios, saltos de línea ni símbolos raros.
export function isValidToken(value: string): boolean {
  return /^[A-Za-z0-9]{20,64}$/.test(value)
}

export function loadToken(): SavedToken | null {
  try {
    const session = sessionStorage.getItem(TOKEN_STORAGE_KEY)
    if (session && isValidToken(session)) {
      return { token: session, remembered: false }
    }
    const local = localStorage.getItem(TOKEN_STORAGE_KEY)
    if (local && isValidToken(local)) {
      return { token: local, remembered: true }
    }
  } catch {
    // almacenamiento bloqueado: seguimos sin token
  }
  return null
}

export function saveToken(token: string, remember: boolean): void {
  clearToken()
  try {
    const storage = remember ? localStorage : sessionStorage
    storage.setItem(TOKEN_STORAGE_KEY, token)
  } catch {
    // si no se puede guardar, el token solo vive en memoria durante la visita
  }
}

export function clearToken(): void {
  try {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY)
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    clearRowsCache()
  } catch {
    // nada que borrar
  }
}