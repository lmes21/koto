// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { useFavorites } from './useFavorites'

afterEach(cleanup)

describe('useFavorites', () => {
    it('comparte la lista entre componentes y la guarda en localStorage', () => {
        const first = renderHook(() => useFavorites())
        const second = renderHook(() => useFavorites())

        act(() => first.result.current.toggleFavorite('NVDA'))

        expect(second.result.current.isFavorite('NVDA')).toBe(true)
        expect(JSON.parse(localStorage.getItem('koto:favorites') ?? '[]')).toContain(
            'NVDA',
        )

        act(() => first.result.current.toggleFavorite('NVDA'))

        expect(second.result.current.isFavorite('NVDA')).toBe(false)
    })
})