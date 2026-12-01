import { describe, expect, it } from 'vitest'
import { hueFromSymbol } from './hueFromSymbol'

describe('hueFromSymbol', () => {
  it('devuelve siempre el mismo tono para el mismo símbolo', () => {
    expect(hueFromSymbol('NVDA')).toBe(hueFromSymbol('NVDA'))
  })

  it('no distingue mayúsculas de minúsculas', () => {
    expect(hueFromSymbol('nvda')).toBe(hueFromSymbol('NVDA'))
  })

  it('devuelve tonos distintos para símbolos distintos', () => {
    expect(hueFromSymbol('NVDA')).not.toBe(hueFromSymbol('AAPL'))
  })

  it('se mantiene entre 0 y 359', () => {
    for (const symbol of ['V', 'MA', 'GOOGL', 'BRK-B']) {
      const hue = hueFromSymbol(symbol)
      expect(hue).toBeGreaterThanOrEqual(0)
      expect(hue).toBeLessThan(360)
    }
  })
})