import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ErrorMessage } from '../components/ErrorMessage'
import { PriceChart } from '../components/PriceChart'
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
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Link to="/" className="text-sm text-slate-400 hover:text-slate-200">
          ← Volver al panel
        </Link>

        <div className="mt-6">
          {loading ? (
            <div
              className="animate-pulse space-y-4"
              role="status"
              aria-label="Cargando acción"
            >
              <div className="h-9 w-32 rounded bg-slate-800" />
              <div className="h-10 w-48 rounded bg-slate-800" />
              <div className="h-72 rounded-2xl bg-slate-800" />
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

  const favorite = isFavorite(stock.symbol)
  const closes = history.data?.map((point) => point.close) ?? []
  const hasData = closes.length > 0
  const rangeChange = hasData
    ? ((closes[closes.length - 1] - closes[0]) / closes[0]) * 100
    : 0
  const isUp = rangeChange >= 0

  return (
    <>
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{stock.symbol}</h1>
          <p className="text-slate-400">
            {stock.name} · {stock.sector}
          </p>
        </div>
        <button
          type="button"
          onClick={() => toggleFavorite(stock.symbol)}
          aria-pressed={favorite}
          aria-label={
            favorite
              ? `Quitar ${stock.symbol} de favoritos`
              : `Añadir ${stock.symbol} a favoritos`
          }
          className={`text-3xl leading-none transition ${
            favorite ? 'text-amber-400' : 'text-slate-600 hover:text-slate-400'
          }`}
        >
          {favorite ? '★' : '☆'}
        </button>
      </header>

      <p className="mt-6 text-4xl font-bold">{formatPrice(stock.price)}</p>
      {hasData && (
        <p
          className={`mt-1 text-sm font-medium ${
            isUp ? 'text-emerald-400' : 'text-rose-400'
          }`}
        >
          {isUp ? '▲' : '▼'} {formatPercent(rangeChange)} en el periodo
          seleccionado
        </p>
      )}

      <div className="mt-6 flex gap-2" role="group" aria-label="Periodo del gráfico">
        {ranges.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setRange(item)}
            aria-pressed={range === item}
            className={`rounded-full px-3 py-1 text-sm transition ${
              range === item
                ? 'bg-sky-500 text-slate-950'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <section className="mt-4 rounded-2xl border border-slate-800 bg-slate-900 p-4">
        {history.error ? (
          <ErrorMessage message={history.error} onRetry={history.retry} />
        ) : history.data ? (
          <PriceChart data={history.data} isUp={isUp} />
        ) : (
          <div
            className="h-72 animate-pulse rounded-xl bg-slate-800"
            role="status"
            aria-label="Cargando gráfico"
          />
        )}
      </section>

      {hasData && (
        <dl className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div className="rounded-xl bg-slate-900 p-4">
            <dt className="text-xs text-slate-400">Mínimo</dt>
            <dd className="mt-1 font-semibold">{formatPrice(Math.min(...closes))}</dd>
          </div>
          <div className="rounded-xl bg-slate-900 p-4">
            <dt className="text-xs text-slate-400">Máximo</dt>
            <dd className="mt-1 font-semibold">{formatPrice(Math.max(...closes))}</dd>
          </div>
          <div className="rounded-xl bg-slate-900 p-4">
            <dt className="text-xs text-slate-400">Variación hoy</dt>
            <dd className="mt-1 font-semibold">
              {formatPercent(stock.changePercent)}
            </dd>
          </div>
        </dl>
      )}

      <p className="mt-8 text-center text-xs text-slate-500">
        {provider.kind === 'demo'
          ? 'Modo demo: datos de ejemplo.'
          : 'Datos de mercado: Tiingo.'}{' '}
        Esto no es consejo de inversión.
      </p>
    </>
  )
}