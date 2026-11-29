import { describe, expect, it } from 'vitest'
import { formatPercent, formatPrice } from './format'

describe('formatPrice', () => {
  it('formatea un número como dólares con dos decimales', () => {
    expect(formatPrice(1234.5)).toBe('$1,234.50')
  })
})

describe('formatPercent', () => {
  it('añade el signo + a los valores positivos', () => {
    expect(formatPercent(2.224)).toBe('+2.22%')
  })

  it('mantiene el signo - en los valores negativos', () => {
    expect(formatPercent(-1.38)).toBe('-1.38%')
  })

  it('no añade signo al cero', () => {
    expect(formatPercent(0)).toBe('0.00%')
  })
})