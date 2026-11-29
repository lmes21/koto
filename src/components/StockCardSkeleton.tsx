export function StockCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse rounded-2xl border border-slate-800 bg-slate-900 p-5"
    >
      <div className="h-5 w-16 rounded bg-slate-800" />
      <div className="mt-2 h-4 w-32 rounded bg-slate-800" />
      <div className="mt-6 h-7 w-24 rounded bg-slate-800" />
      <div className="mt-2 h-4 w-16 rounded bg-slate-800" />
    </div>
  )
}