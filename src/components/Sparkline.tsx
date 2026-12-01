import { sparklinePath } from '../utils/sparklinePath'

interface SparklineProps {
    values: number[]
    className?: string
}

const WIDTH = 100
const HEIGHT = 32

export function Sparkline({ values, className = '' }: SparklineProps) {
    const path = sparklinePath(values, WIDTH, HEIGHT)
    if (path === '') return null

    const isUp = values[values.length - 1] >= values[0]

    return (
        <svg
            aria-hidden="true"
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            preserveAspectRatio="none"
            className={`${isUp ? 'text-up' : 'text-down'} ${className}`}
        >
            <path
                d={path}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    )
}