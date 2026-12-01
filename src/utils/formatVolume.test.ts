import { describe, expect, it } from 'vitest'
import { formatVolume } from './format'

describe('formatVolume', () => {
    it('abrevia millones', () => {
        expect(formatVolume(64_500_000)).toBe('64.5M')
    })

    it('abrevia miles de millones', () => {
        expect(formatVolume(2_500_000_000)).toBe('2.5B')
    })

    it('deja los números pequeños tal cual', () => {
        expect(formatVolume(950)).toBe('950')
    })
})