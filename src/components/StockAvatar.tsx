import { hueFromSymbol } from '../utils/hueFromSymbol'

interface StockAvatarProps {
  symbol: string
  size?: 'sm' | 'lg'
}

export function StockAvatar({ symbol, size = 'sm' }: StockAvatarProps) {
  const hue = hueFromSymbol(symbol)
  const sizeClasses = size === 'lg' ? 'h-14 w-14 text-lg' : 'h-10 w-10 text-sm'

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-xl font-semibold ${sizeClasses}`}
      style={{
        backgroundColor: `hsl(${hue} 35% 18%)`,
        color: `hsl(${hue} 85% 78%)`,
      }}
    >
      {symbol.slice(0, 2)}
    </span>
  )
}