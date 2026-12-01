interface FollowButtonProps {
    symbol: string
    isFollowing: boolean
    onToggle: (symbol: string) => void
}

export function FollowButton({ symbol, isFollowing, onToggle }: FollowButtonProps) {
    return (
        <button
            type="button"
            onClick={() => onToggle(symbol)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${isFollowing
                    ? 'border border-line bg-surface text-ink hover:border-zinc-600'
                    : 'bg-up text-canvas hover:brightness-110'
                }`}
        >
            {isFollowing ? '✓ Siguiendo' : '+ Seguir'}
        </button>
    )
}