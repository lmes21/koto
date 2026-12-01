import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { CatalogItem } from '../data/catalog'
import { COMPANY_INFO } from '../data/companyInfo'
import type { PricePoint } from '../types/stock'
import { biggestMoves } from '../utils/biggestMoves'
import { formatPercent } from '../utils/format'
import { formatShortDate } from '../utils/formatDate'
import { StockAvatar } from './StockAvatar'

function SideCard({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="rounded-3xl border border-line bg-surface p-5">
            <h2 className="text-sm font-semibold">{title}</h2>
            {children}
        </section>
    )
}

export function AboutCard({ symbol }: { symbol: string }) {
    const text = COMPANY_INFO[symbol]
    if (!text) return null

    return (
        <SideCard title="Acerca de">
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
        </SideCard>
    )
}

export function MovesCard({ points }: { points: PricePoint[] }) {
    const moves = biggestMoves(points)
    if (moves.length === 0) return null

    return (
        <SideCard title="Mayores movimientos del periodo">
            <ul className="mt-3 space-y-2">
                {moves.map((move) => (
                    <li
                        key={move.date}
                        className="flex items-center justify-between rounded-2xl bg-surface-raised px-4 py-3"
                    >
                        <span className="text-sm text-ink-muted">
                            {formatShortDate(move.date)}
                        </span>
                        <span
                            className={`text-sm font-semibold ${move.changePercent >= 0 ? 'text-up' : 'text-down'
                                }`}
                        >
                            {formatPercent(move.changePercent)}
                        </span>
                    </li>
                ))}
            </ul>
        </SideCard>
    )
}

export function SectorPeersCard({ items }: { items: CatalogItem[] }) {
    if (items.length === 0) return null

    return (
        <SideCard title="Más del sector">
            <ul className="mt-3 space-y-1">
                {items.map((item) => (
                    <li key={item.symbol}>
                        <Link
                            to={`/stock/${item.symbol}`}
                            className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-surface-raised"
                        >
                            <StockAvatar symbol={item.symbol} />
                            <div className="min-w-0">
                                <p className="text-sm font-semibold">{item.symbol}</p>
                                <p className="truncate text-xs text-ink-muted">{item.name}</p>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </SideCard>
    )
}