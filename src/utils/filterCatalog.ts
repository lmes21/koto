import type { CatalogItem } from '../data/catalog'

interface CatalogFilters {
  query: string
  sector: string
}

export function filterCatalog(
  items: CatalogItem[],
  { query, sector }: CatalogFilters,
): CatalogItem[] {
  const text = query.trim().toLowerCase()

  return items.filter((item) => {
    const matchesSector = sector === 'Todos' || item.sector === sector
    const matchesText =
      text === '' ||
      item.symbol.toLowerCase().includes(text) ||
      item.name.toLowerCase().includes(text)
    return matchesSector && matchesText
  })
}