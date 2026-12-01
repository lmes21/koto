import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ErrorMessage } from '../components/ErrorMessage'
import { FavoriteButton } from '../components/FavoriteButton'
import { pillClass } from '../components/pillClass'
import { PriceChart } from '../components/PriceChart'
import { StockAvatar } from '../components/StockAvatar'
import { useDataSource } from '../context/dataSourceContext'
import { RANGE_DAYS, type TimeRange } from '../data/mockHistory'
import { useAsync } from '../hooks/useAsync'
import { useFavorites } from '../hooks/useFavorites'
import type { Stock } from '../types/stock'
import { formatPercent, formatPrice } from '../utils/format'

const ranges = Object.keys(RANGE_DAYS) as TimeRange[]

export function StockDetailPage() {
  const { symbol = '' } = useParams()
  const { provider } = useDataSource()
  const loadStock = useCallback(
    () => provider.fetchStock(symbol),
    [provider, symbol],
  )
  const { data: stock, loading, error, retry } = useAsync(loadStock)

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Link to="/" className="text-sm text-ink-muted transition hover:text-ink">
          ← Volver al panel
        </Link>

        <div className="mt-6">
          {loading ? (
            <div
              className="animate-pulse space-y-4"
              role="status"
              aria-label="Cargando acción"
            >
              <div className="h-14 w-64 rounded-2xl bg-surface-raised" />
              <div className="h-12 w-56 rounded-2xl bg-surface-raised" />
              <div className="h-80 rounded-3xl bg-surface-raised" />
            </div>
          ) : error ? (
            <ErrorMessage message={error} onRetry={retry} />
          ) : stock ? (
            <StockDetail stock={stock} />
          ) : (
            <p className="py-16 text-center text-xl">No encontramos esa acción.</p>
          )}
        </div>
      </div>
    </div>
  )
}

function StockDetail({ stock }: { stock: Stock }) {
  const [range, setRange] = useState<TimeRange>('1M')
  const { isFavorite, toggleFavorite } = useFavorites()
  const { provider } = useDataSource()

  const loadHistory = useCallback(
    () => provider.fetchHistory(stock.symbol, RANGE_DAYS[range]),
    [provider, stock.symbol, range],
  )
  const history = useAsync(loadHistory)

  const closes = history.data?.map((point) => point.close) ?? []
  const hasData = closes.length > 0
  const rangeChange = hasData
    ? ((closes[closes.length - 1] - closes[0]) / closes[0]) * 100
    : 0
  const isUp = rangeChange >= 0
  const dayUp = stock.changePercent >= 0

  return (
    <>
      <header className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <StockAvatar symbol={stock.symbol} size="lg" />
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-semibold tracking-tight">
              {stock.name}
            </h1>
            <p className="text-sm text-ink-muted">
              {stock.symbol} · {stock.sector}
            </p>
          </div>
        </div>
        <FavoriteButton
          symbol={stock.symbol}
          isFavorite={isFavorite(stock.symbol)}
          onToggle={toggleFavorite}
          size="lg"
        />
      </header>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <p className="text-5xl font-semibold tracking-tight">
          {formatPrice(stock.price)}
        </p>
        {hasData && (
          <span
            className={`rounded-full px-3 py-1 text-sm font-medium ${isUp ? 'bg-up/15 text-up' : 'bg-down/15 text-down'
              }`}
          >
            {isUp ? '▲' : '▼'} {formatPercent(rangeChange)}
          </span>
        )}
      </div>
      {hasData && (
        <p className="mt-2 text-sm text-ink-muted">
          Variación en el periodo seleccionado
        </p>
      )}

      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Periodo del gráfico"
      >
        {ranges.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setRange(item)}
            aria-pressed={range === item}
            className={pillClass(range === item)}
          >
            {item}
          </button>
        ))}
      </div>

      <section className="mt-4 rounded-3xl border border-line bg-surface p-4 sm:p-6">
        {history.error ? (
          <ErrorMessage message={history.error} onRetry={history.retry} />
        ) : history.data ? (
          <PriceChart data={history.data} isUp={isUp} />
        ) : (
          <div
            className="h-72 animate-pulse rounded-2xl bg-surface-raised sm:h-80"
            role="status"
            aria-label="Cargando gráfico"
          />
        )}
      </section>

      {hasData && (
        <dl className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
          <div className="rounded-2xl border border-line bg-surface p-4">
            <dt className="text-xs text-ink-muted">Mínimo</dt>
            <dd className="mt-1 text-lg font-semibold">
              {formatPrice(Math.min(...closes))}
            </dd>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <dt className="text-xs text-ink-muted">Máximo</dt>
            <dd className="mt-1 text-lg font-semibold">
              {formatPrice(Math.max(...closes))}
            </dd>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <dt className="text-xs text-ink-muted">Variación hoy</dt>
            <dd
              className={`mt-1 text-lg font-semibold ${dayUp ? 'text-up' : 'text-down'
                }`}
            >
              {formatPercent(stock.changePercent)}
            </dd>
          </div>
        </dl>
      )}

      <p className="mt-8 text-center text-xs text-ink-muted">
        {provider.kind === 'demo'
          ? 'Modo demo: datos de ejemplo.'
          : 'Datos de mercado: Tiingo.'}{' '}
        Esto no es consejo de inversión.
      </p>
    </>
  )
}