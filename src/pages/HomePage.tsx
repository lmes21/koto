import { useCallback, useState } from 'react'
import { DataSourceSettings } from '../components/DataSourceSettings'
import { ErrorMessage } from '../components/ErrorMessage'
import { Pagination } from '../components/Pagination'
import { SearchBar } from '../components/SearchBar'
import { SectorFilter } from '../components/SectorFilter'
import { StockCard } from '../components/StockCard'
import { StockCardSkeleton } from '../components/StockCardSkeleton'
import { TrendFilter } from '../components/TrendFilter'
import { useDataSource } from '../context/dataSourceContext'
import { STOCK_CATALOG } from '../data/catalog'
import { useAsync } from '../hooks/useAsync'
import { useDebounce } from '../hooks/useDebounce'
import { useFavorites } from '../hooks/useFavorites'
import type { Trend } from '../types/stock'
import { filterCatalog } from '../utils/filterCatalog'
import { filterStocks } from '../utils/filterStocks'
import { paginate, totalPages } from '../utils/paginate'
import { pillClass } from '../components/pillClass'

const PAGE_SIZE = 6
const SECTORS = [...new Set(STOCK_CATALOG.map((item) => item.sector))]

export function HomePage() {
  const [query, setQuery] = useState('')
  const [sector, setSector] = useState('Todos')
  const [trend, setTrend] = useState<Trend>('all')
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [page, setPage] = useState(1)
  const debouncedQuery = useDebounce(query, 300)
  const { isFavorite, toggleFavorite } = useFavorites()
  const { provider } = useDataSource()

  // Con datos de ejemplo se carga todo el catálogo (es local y gratis), así que
  // se puede filtrar por tendencia al instante. Con datos reales solo se piden
  // las acciones de la página visible, para no agotar el cupo de Tiingo.
  const canFilterByTrend = provider.kind === 'demo'

  const scoped = onlyFavorites
    ? STOCK_CATALOG.filter((item) => isFavorite(item.symbol))
    : STOCK_CATALOG
  const byText = filterCatalog(scoped, { query: debouncedQuery, sector })

  const requestPage = Math.min(page, totalPages(byText.length, PAGE_SIZE))
  const requestedItems = canFilterByTrend
    ? STOCK_CATALOG
    : paginate(byText, requestPage, PAGE_SIZE)
  const requestedKey = requestedItems.map((item) => item.symbol).join(',')

  const loadStocks = useCallback(
    () =>
      provider.fetchStocks(requestedKey === '' ? [] : requestedKey.split(',')),
    [provider, requestedKey],
  )
  const { data, loading, error, retry } = useAsync(loadStocks)

  const stocks = data ?? []
  const stockBySymbol = new Map(stocks.map((stock) => [stock.symbol, stock]))

  const symbolsPassingTrend =
    canFilterByTrend && trend !== 'all'
      ? new Set(
          filterStocks(stocks, { query: '', sector: 'Todos', trend }).map(
            (stock) => stock.symbol,
          ),
        )
      : null
  const matches = symbolsPassingTrend
    ? byText.filter((item) => symbolsPassingTrend.has(item.symbol))
    : byText

  const pages = totalPages(matches.length, PAGE_SIZE)
  const currentPage = Math.min(page, pages)
  const pageItems = paginate(matches, currentPage, PAGE_SIZE)
  const visibleStocks = pageItems.flatMap((item) => {
    const stock = stockBySymbol.get(item.symbol)
    return stock ? [stock] : []
  })
  const missing =
    !canFilterByTrend && data
      ? pageItems.filter((item) => !stockBySymbol.has(item.symbol))
      : []

  const handleQueryChange = (value: string) => {
    setQuery(value)
    setPage(1)
  }

  const handleSectorChange = (value: string) => {
    setSector(value)
    setPage(1)
  }

  const handleTrendChange = (value: Trend) => {
    setTrend(value)
    setPage(1)
  }

  const handleOnlyFavoritesChange = (value: boolean) => {
    setOnlyFavorites(value)
    setPage(1)
  }

  const emptyMessage =
    onlyFavorites && scoped.length === 0
      ? 'Aún no tienes favoritas. Pulsa la ★ de una acción para guardarla.'
      : 'No hay acciones que coincidan con tu búsqueda.'

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-raised text-up"
          >
            <svg viewBox="0 0 32 32" className="h-6 w-6">
              <path
                d="M8 22 L14 14 L18 18 L25 9"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Koto</h1>
            <p className="text-sm text-ink-muted">Panel de acciones</p>
          </div>
        </div>
        <DataSourceSettings />
      </header>

      <section className="mx-auto max-w-6xl space-y-4 px-4 pb-6">
        <SearchBar value={query} onChange={handleQueryChange} />
        <SectorFilter
          sectors={SECTORS}
          selected={sector}
          onSelect={handleSectorChange}
        />
        <div className="flex flex-wrap items-center gap-4">
          {canFilterByTrend ? (
            <TrendFilter selected={trend} onSelect={handleTrendChange} />
          ) : (
            <p className="text-xs text-ink-muted">
              La tendencia solo se filtra en modo demo: con datos reales se
              consulta una página cada vez para cuidar el límite de Tiingo.
            </p>
          )}
          <button
            type="button"
            onClick={() => handleOnlyFavoritesChange(!onlyFavorites)}
            aria-pressed={onlyFavorites}
            className={pillClass(onlyFavorites)}
          >
            ★ Solo favoritas
          </button>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 pb-12">
        {loading && !data ? (
          <div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            role="status"
            aria-label="Cargando acciones"
          >
            {Array.from({ length: PAGE_SIZE }, (_, index) => (
              <StockCardSkeleton key={index} />
            ))}
          </div>
        ) : error ? (
          <ErrorMessage message={error} onRetry={retry} />
        ) : visibleStocks.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-8 text-center text-ink-muted">
            {emptyMessage}
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleStocks.map((stock) => (
              <StockCard
                key={stock.symbol}
                stock={stock}
                isFavorite={isFavorite(stock.symbol)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}

        {missing.length > 0 && (
          <p className="mt-4 text-sm text-amber-300" role="status">
            Sin datos ahora mismo para: {missing.map((item) => item.symbol).join(', ')}.
            Puede que Tiingo aún no tenga esa acción o que hayas agotado el cupo
            por hora.
          </p>
        )}

        <Pagination
          page={currentPage}
          totalPages={pages}
          onPageChange={setPage}
        />

        <p className="mt-8 text-center text-xs text-ink-muted">
          {provider.kind === 'demo'
            ? 'Modo demo: datos de ejemplo.'
            : 'Datos de mercado: Tiingo.'}{' '}
          Esto no es consejo de inversión.
        </p>
      </main>
    </div>
  )
}