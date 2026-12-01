import type { PricePoint } from '../types/stock'

export interface Move {
    date: string
    changePercent: number
}

// Los días con mayor variación respecto al cierre anterior, de mayor a menor
// en valor absoluto.
export function biggestMoves(points: PricePoint[], count = 3): Move[] {
    const moves: Move[] = []

    for (let index = 1; index < points.length; index++) {
        const previous = points[index - 1].close
        if (previous === 0) continue
        moves.push({
            date: points[index].date,
            changePercent: ((points[index].close - previous) / previous) * 100,
        })
    }

    return moves
        .sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))
        .slice(0, count)
}