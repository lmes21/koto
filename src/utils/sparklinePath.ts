const PADDING = 2

// Convierte una serie de valores en el trazo (atributo `d`) de un SVG.
export function sparklinePath(
    values: number[],
    width: number,
    height: number,
): string {
    if (values.length < 2) return ''

    const min = Math.min(...values)
    const max = Math.max(...values)
    const stepX = width / (values.length - 1)
    const usableHeight = height - PADDING * 2

    return values
        .map((value, index) => {
            const ratio = max === min ? 0.5 : (value - min) / (max - min)
            const x = index * stepX
            const y = PADDING + (1 - ratio) * usableHeight
            return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
        })
        .join(' ')
}