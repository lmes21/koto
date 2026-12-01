import { describe, expect, it } from 'vitest'
import { sparklinePath } from './sparklinePath'

describe('sparklinePath', () => {
    it('dibuja de izquierda a derecha, con los valores altos arriba', () => {
        expect(sparklinePath([1, 2, 3], 100, 10)).toBe('M0.0 8.0 L50.0 5.0 L100.0 2.0')
    })

    it('dibuja una línea recta en el centro si todos los valores son iguales', () => {
        expect(sparklinePath([5, 5], 100, 10)).toBe('M0.0 5.0 L100.0 5.0')
    })

    it('devuelve un texto vacío con menos de dos valores', () => {
        expect(sparklinePath([], 100, 10)).toBe('')
        expect(sparklinePath([3], 100, 10)).toBe('')
    })
})