import type { Trend } from '../types/stock'
import { pillClass } from './pillClass'

interface TrendFilterProps {
  selected: Trend
  onSelect: (trend: Trend) => void
}

const options: { value: Trend; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'up', label: '▲ Suben' },
  { value: 'down', label: '▼ Bajan' },
]

export function TrendFilter({ selected, onSelect }: TrendFilterProps) {
  return (
    <div
      className="flex gap-2"
      role="group"
      aria-label="Filtrar por tendencia del día"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onSelect(option.value)}
          aria-pressed={selected === option.value}
          className={pillClass(selected === option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}