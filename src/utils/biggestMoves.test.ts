import { describe, expect, it } from 'vitest'
import { biggestMoves } from './biggestMoves'

const points = [
    { date: '2026-11-01', close: 100 },
    { date: '2026-11-02', close: 110 },
    { date: '2026-11-03', close: 104.5 },
    { date: '2026-11-04', close: 104.5 },
]

describe('biggestMoves', () => {
    it('ordena por el tamaño de la variación, sin importar el signo', () => {
        const moves = biggestMoves(points)
        expect(moves.map((move) => move.date)).toEqual([
            '2026-11-02',
            '2026-11-03',
            '2026-11-04',
        ])
        expect(moves[0].changePercent).toBeCloseTo(10)
        expect(moves[1].changePercent).toBeCloseTo(-5)
    })

    it('respeta el máximo pedido', () => {
        expect(biggestMoves(points, 1)).toHaveLength(1)
    })

    it('devuelve una lista vacía con menos de dos puntos', () => {
        expect(biggestMoves([])).toEqual([])
        expect(biggestMoves([points[0]])).toEqual([])
    })
})