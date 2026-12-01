export function pillClass(active: boolean): string {
  const base = 'rounded-full border px-3.5 py-1.5 text-sm transition'
  return active
    ? `${base} border-up bg-up font-medium text-canvas`
    : `${base} border-line bg-surface text-ink-muted hover:border-zinc-600 hover:text-ink`
}