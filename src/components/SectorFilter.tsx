import { pillClass } from './pillClass'

interface SectorFilterProps {
  sectors: string[]
  selected: string
  onSelect: (sector: string) => void
}

export function SectorFilter({ sectors, selected, onSelect }: SectorFilterProps) {
  const options = ['Todos', ...sectors]

  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filtrar por sector"
    >
      {options.map((sector) => (
        <button
          key={sector}
          type="button"
          onClick={() => onSelect(sector)}
          aria-pressed={selected === sector}
          className={pillClass(selected === sector)}
        >
          {sector}
        </button>
      ))}
    </div>
  )
}