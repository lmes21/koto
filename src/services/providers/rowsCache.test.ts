// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearRowsCache, readCachedRows, writeCachedRows } from './rowsCache'

const isNumber = (value: unknown): value is number => typeof value === 'number'

describe('rowsCache', () => {
  beforeEach(() => sessionStorage.clear())
  afterEach(() => vi.useRealTimers())

  it('guarda y recupera filas', () => {
    writeCachedRows('AAPL:2026-11-01', [1, 2, 3], 1000)
    expect(readCachedRows('AAPL:2026-11-01', isNumber)).toEqual([1, 2, 3])
  })

  it('devuelve null cuando la entrada caducó', () => {
    vi.useFakeTimers()
    writeCachedRows('A', [1], 1000)
    vi.advanceTimersByTime(1001)
    expect(readCachedRows('A', isNumber)).toBeNull()
  })

  it('descarta datos con forma inválida', () => {
    sessionStorage.setItem(
      'koto:rows:B',
      JSON.stringify({ expires: Date.now() + 1000, rows: ['no es número'] }),
    )
    expect(readCachedRows('B', isNumber)).toBeNull()
  })

  it('ignora JSON corrupto', () => {
    sessionStorage.setItem('koto:rows:C', '{esto no es json')
    expect(readCachedRows('C', isNumber)).toBeNull()
  })

  it('clearRowsCache borra solo las claves de Koto', () => {
    sessionStorage.setItem('otra-app', 'intacta')
    writeCachedRows('A', [1], 1000)
    clearRowsCache()
    expect(readCachedRows('A', isNumber)).toBeNull()
    expect(sessionStorage.getItem('otra-app')).toBe('intacta')
  })
})