// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Stock } from '../types/stock'
import { StockCard } from './StockCard'

const stock: Stock = {
  symbol: 'NVDA',
  name: 'NVIDIA',
  sector: 'Tecnología',
  price: 142.5,
  change: 3.1,
  changePercent: 2.22,
}

afterEach(cleanup)

function renderCard(isFavorite = false) {
  const onToggleFavorite = vi.fn()
  render(
    <MemoryRouter>
      <StockCard
        stock={stock}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />
    </MemoryRouter>,
  )
  return onToggleFavorite
}

describe('StockCard', () => {
  it('muestra el ticker, el nombre y el precio', () => {
    renderCard()
    expect(screen.getByText('NVDA')).toBeTruthy()
    expect(screen.getByText('NVIDIA')).toBeTruthy()
    expect(screen.getByText('$142.50')).toBeTruthy()
  })

  it('muestra la variación positiva con su signo', () => {
    renderCard()
    expect(screen.getByText('▲ +2.22%')).toBeTruthy()
  })

  it('llama a onToggleFavorite con el ticker al pulsar la estrella', async () => {
    const user = userEvent.setup()
    const onToggleFavorite = renderCard()

    await user.click(
      screen.getByRole('button', { name: 'Añadir NVDA a favoritos' }),
    )

    expect(onToggleFavorite).toHaveBeenCalledWith('NVDA')
  })

  it('marca la estrella como pulsada cuando es favorita', () => {
    renderCard(true)
    const button = screen.getByRole('button', { name: 'Quitar NVDA de favoritos' })
    expect(button.getAttribute('aria-pressed')).toBe('true')
  })
})