import { formatPrice } from '../utils/format'
import { formatLongDate } from '../utils/formatDate'

interface ChartTooltipProps {
    active?: boolean
    payload?: ReadonlyArray<{ value?: number | string }>
    label?: string | number
}

export function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
    const value = payload?.[0]?.value
    if (!active || value === undefined || typeof label !== 'string') return null

    return (
        <div className="rounded-xl border border-line bg-surface-raised px-3 py-2 shadow-lg">
            <p className="text-xs text-ink-muted">{formatLongDate(label)}</p>
            <p className="text-sm font-semibold">{formatPrice(Number(value))}</p>
        </div>
    )
}