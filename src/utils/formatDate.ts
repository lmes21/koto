const shortFormat = new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'short',
})
const longFormat = new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
})

// Acepta "2026-11-02" o "2026-11-02T00:00:00.000Z". Se construye con año, mes y
// día locales para que la zona horaria no mueva la fecha un día.
function parse(isoDate: string): Date {
    const [year, month, day] = isoDate.slice(0, 10).split('-').map(Number)
    return new Date(year, month - 1, day)
}

export function formatShortDate(isoDate: string): string {
    return shortFormat.format(parse(isoDate))
}

export function formatLongDate(isoDate: string): string {
    return longFormat.format(parse(isoDate))
}