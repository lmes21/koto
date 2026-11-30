import { describe, expect, it } from 'vitest'
import type { CatalogItem } from '../data/catalog'
import { filterCatalog } from './filterCatalog'

const items: CatalogItem[] = [
  { symbol: 'AMD', name: 'Advanced Micro Devices', sector: 'Tecnología' },
  { symbol: 'MSFT', name: 'Microsoft', sector: 'Tecnología' },
  { symbol: 'LLY', name: 'Eli Lilly', sector: 'Salud' },
]

describe('filterCatalog', () => {
  it('devuelve todo si no hay filtros', () => {
    expect(filterCatalog(items, { query: '', sector: 'Todos' })).toHaveLength(3)
  })

  it('busca por símbolo sin distinguir mayúsculas', () => {
    const result = filterCatalog(items, { query: 'msft', sector: 'Todos' })
    expect(result.map((item) => item.symbol)).toEqual(['MSFT'])
  })

  it('busca por nombre', () => {
    const result = filterCatalog(items, { query: 'micro', sector: 'Todos' })
    expect(result.map((item) => item.symbol)).toEqual(['AMD', 'MSFT'])
  })

  it('filtra por sector', () => {
    const result = filterCatalog(items, { query: '', sector: 'Salud' })
    expect(result.map((item) => item.symbol)).toEqual(['LLY'])
  })

  it('devuelve una lista vacía si nada coincide', () => {
    expect(filterCatalog(items, { query: 'zzz', sector: 'Todos' })).toEqual([])
  })
})