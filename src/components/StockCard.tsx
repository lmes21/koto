import { Link } from 'react-router'
import type { Stock } from '../types/stock'
import { formatPercent, formatPrice } from '../utils/format'
import { StockAvatar } from './StockAvatar'

interface StockCardProps {
  stock: Stock
  isFavorite: boolean
  onToggleFavorite: (symbol: string) => void
}

export function StockCard({ stock, isFavorite, onToggleFavorite }: StockCardProps) {
  const isUp = stock.changePercent >= 0

  return (
    <article className="rounded-3xl border border-line bg-surface p-5 transition hover:border-zinc-600 hover:bg-surface-raised">
      <div className="flex items-start justify-between gap-3">
        <Link
          to={`/stock/${stock.symbol}`}
          className="flex min-w-0 items-center gap-3 rounded-xl hover:text-up"
        >
          <StockAvatar symbol={stock.symbol} />
          <div className="min-w-0">
            <h2 className="text-base font-semibold leading-tight">{stock.symbol}</h2>
            <p className="truncate text-sm text-ink-muted">{stock.name}</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => onToggleFavorite(stock.symbol)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Quitar ${stock.symbol} de favoritos`
              : `Añadir ${stock.symbol} a favoritos`
          }
          className={`rounded-full p-1 transition ${
            isFavorite ? 'text-amber-300' : 'text-ink-muted hover:text-ink'
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          >
            <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />
          </svg>
        </button>
      </div>

      <div className="mt-6 flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold tracking-tight">
          {formatPrice(stock.price)}
        </p>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
            isUp ? 'bg-up/15 text-up' : 'bg-down/15 text-down'
          }`}
        >
          {isUp ? '▲' : '▼'} {formatPercent(stock.changePercent)}
        </span>
      </div>

      <p className="mt-3 text-xs text-ink-muted">{stock.sector}</p>
    </article>
  )
}