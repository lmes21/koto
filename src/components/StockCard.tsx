import { Link } from 'react-router'
import type { Stock } from '../types/stock'
import { formatPercent, formatPrice } from '../utils/format'
import { FavoriteButton } from './FavoriteButton'
import { StockAvatar } from './StockAvatar'
import { Sparkline } from './Sparkline'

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
        <FavoriteButton
          symbol={stock.symbol}
          isFavorite={isFavorite}
          onToggle={onToggleFavorite}
        />
      </div>

      <div className="mt-6 flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold tracking-tight">
          {formatPrice(stock.price)}
        </p>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${isUp ? 'bg-up/15 text-up' : 'bg-down/15 text-down'
            }`}
        >
          {isUp ? '▲' : '▼'} {formatPercent(stock.changePercent)}
        </span>
      </div>

      {stock.spark && <Sparkline values={stock.spark} className="mt-4 h-10 w-full" />}
      
      <p className="mt-3 text-xs text-ink-muted">{stock.sector}</p>
    </article>
  )
}