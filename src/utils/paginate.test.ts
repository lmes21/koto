import { describe, expect, it } from 'vitest'
import { paginate, totalPages } from './paginate'

const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

describe('paginate', () => {
  it('devuelve los elementos de la primera página', () => {
    expect(paginate(items, 1, 6)).toEqual([1, 2, 3, 4, 5, 6])
  })

  it('devuelve los restantes en la última página', () => {
    expect(paginate(items, 2, 6)).toEqual([7, 8, 9, 10])
  })

  it('devuelve una lista vacía si la página no existe', () => {
    expect(paginate(items, 3, 6)).toEqual([])
  })
})

describe('totalPages', () => {
  it('redondea hacia arriba', () => {
    expect(totalPages(10, 6)).toBe(2)
  })

  it('devuelve al menos una página aunque no haya elementos', () => {
    expect(totalPages(0, 6)).toBe(1)
  })
})