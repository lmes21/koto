interface ErrorMessageProps {
  message: string
  onRetry: () => void
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-rose-900 bg-rose-950/40 p-8 text-center"
    >
      <p className="font-medium text-rose-300">Algo ha salido mal</p>
      <p className="mt-1 text-sm text-slate-400">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-sm transition hover:bg-slate-700"
      >
        Reintentar
      </button>
    </div>
  )
}