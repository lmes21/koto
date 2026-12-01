interface FavoriteButtonProps {
    symbol: string
    isFavorite: boolean
    onToggle: (symbol: string) => void
    size?: 'md' | 'lg'
}

export function FavoriteButton({
    symbol,
    isFavorite,
    onToggle,
    size = 'md',
}: FavoriteButtonProps) {
    return (
        <button
            type="button"
            onClick={() => onToggle(symbol)}
            aria-pressed={isFavorite}
            aria-label={
                isFavorite
                    ? `Quitar ${symbol} de favoritos`
                    : `Añadir ${symbol} a favoritos`
            }
            className={`shrink-0 rounded-full p-1.5 transition ${isFavorite ? 'text-amber-300' : 'text-ink-muted hover:text-ink'
                }`}
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className={size === 'lg' ? 'h-8 w-8' : 'h-6 w-6'}
                fill={isFavorite ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
            >
                <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />
            </svg>
        </button>
    )
}