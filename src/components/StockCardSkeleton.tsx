export function StockCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse rounded-3xl border border-line bg-surface p-5"
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-surface-raised" />
        <div className="space-y-2">
          <div className="h-4 w-16 rounded bg-surface-raised" />
          <div className="h-3 w-28 rounded bg-surface-raised" />
        </div>
      </div>
      <div className="mt-6 flex items-end justify-between">
        <div className="h-8 w-28 rounded bg-surface-raised" />
        <div className="h-6 w-16 rounded-full bg-surface-raised" />
      </div>
      <div className="mt-3 h-3 w-20 rounded bg-surface-raised" />
    </div>
  )
}