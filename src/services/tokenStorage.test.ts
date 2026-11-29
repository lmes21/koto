// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import {
  clearToken,
  isValidToken,
  loadToken,
  saveToken,
  TOKEN_STORAGE_KEY,
} from './tokenStorage'

const TOKEN = 'a1b2c3d4e5'.repeat(4)

afterEach(() => {
  sessionStorage.clear()
  localStorage.clear()
})

describe('isValidToken', () => {
  it('acepta un token alfanumérico de longitud normal', () => {
    expect(isValidToken(TOKEN)).toBe(true)
  })

  it('rechaza espacios, símbolos y valores demasiado cortos', () => {
    expect(isValidToken('abc')).toBe(false)
    expect(isValidToken(`${TOKEN} `)).toBe(false)
    expect(isValidToken(`${TOKEN}\n`)).toBe(false)
    expect(isValidToken(`${TOKEN}; drop`)).toBe(false)
  })
})

describe('tokenStorage', () => {
  it('guarda el token solo en sessionStorage por defecto', () => {
    saveToken(TOKEN, false)
    expect(sessionStorage.getItem(TOKEN_STORAGE_KEY)).toBe(TOKEN)
    expect(localStorage.getItem(TOKEN_STORAGE_KEY)).toBeNull()
  })

  it('usa localStorage únicamente si el usuario pide recordarlo', () => {
    saveToken(TOKEN, true)
    expect(localStorage.getItem(TOKEN_STORAGE_KEY)).toBe(TOKEN)
    expect(sessionStorage.getItem(TOKEN_STORAGE_KEY)).toBeNull()
    expect(loadToken()).toEqual({ token: TOKEN, remembered: true })
  })

  it('borra el token de ambos almacenamientos', () => {
    saveToken(TOKEN, true)
    clearToken()
    expect(loadToken()).toBeNull()
  })

  it('ignora valores guardados con un formato no válido', () => {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, 'esto no es un token')
    expect(loadToken()).toBeNull()
  })
})