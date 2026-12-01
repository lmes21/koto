import { describe, expect, it } from 'vitest'
import { formatLongDate, formatShortDate } from './formatDate'

describe('formatDate', () => {
    it('formatea fechas cortas en español', () => {
        expect(formatShortDate('2026-11-02')).toBe('2 nov')
    })

    it('formatea fechas largas en español', () => {
        expect(formatLongDate('2026-11-02')).toBe('2 de noviembre de 2026')
    })

    it('ignora la parte de la hora', () => {
        expect(formatShortDate('2026-11-02T00:00:00.000Z')).toBe('2 nov')
    })
})