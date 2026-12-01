import { useCallback } from 'react'
import { Link } from 'react-router'
import { useDataSource } from '../context/dataSourceContext'
import { STOCK_CATALOG } from '../data/catalog'
import { useAsync } from '../hooks/useAsync'
import { useFavorites } from '../hooks/useFavorites'
import { formatPercent } from '../utils/format'
import { Sparkline } from './Sparkline'
import { StockAvatar } from './StockAvatar'

const MAX_ITEMS = 5

export function Watchlist() {
    const { favorites } = useFavorites()
    const { provider } = useDataSource()

    const items = favorites
        .slice(0, MAX_ITEMS)
        .flatMap((symbol) => STOCK_CATALOG.filter((item) => item.symbol === symbol))
    const symbolsKey = items.map((item) => item.symbol).join(',')

    const load = useCallback(
        () => provider.fetchStocks(symbolsKey === '' ? [] : symbolsKey.split(',')),
        [provider, symbolsKey],
    )
    const { data, error } = useAsync(load)
    const stockBySymbol = new Map(
        (data ?? []).map((stock) => [stock.symbol, stock]),
    )
    const hidden = Math.max(0, favorites.length - MAX_ITEMS)

    return (
        <section aria-labelledby="watchlist-title">
            <h2
                id="watchlist-title"
                className="px-3 text-xs font-medium uppercase tracking-wider text-ink-muted"
            >
                Seguimiento
            </h2>

            {items.length === 0 ? (
                <p className="mt-3 px-3 text-sm text-ink-muted">
                    Pulsa «+ Seguir» en una acción para verla aquí.
                </p>
            ) : (
                <ul className="mt-2 space-y-1">
                    {items.map((item) => {
                        const stock = stockBySymbol.get(item.symbol)
                        const isUp = (stock?.changePercent ?? 0) >= 0

                        return (
                            <li key={item.symbol}>
                                <Link
                                    to={`/stock/${item.symbol}`}
                                    className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-surface-raised"
                                >
                                    <StockAvatar symbol={item.symbol} />
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold">{item.symbol}</p>
                                        <p className="truncate text-xs text-ink-muted">{item.name}</p>
                                    </div>
                                    {stock && (
                                        <div className="flex flex-col items-end gap-1">
                                            {stock.spark && (
                                                <Sparkline values={stock.spark} className="h-5 w-14" />
                                            )}
                                            <span
                                                className={`text-xs font-medium ${isUp ? 'text-up' : 'text-down'
                                                    }`}
                                            >
                                                {formatPercent(stock.changePercent)}
                                            </span>
                                        </div>
                                    )}
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            )}

            {hidden > 0 && (
                <p className="mt-2 px-3 text-xs text-ink-muted">y {hidden} más</p>
            )}
            {error && (
                <p className="mt-2 px-3 text-xs text-ink-muted">
                    No se pudieron cargar los precios.
                </p>
            )}
        </section>
    )
}