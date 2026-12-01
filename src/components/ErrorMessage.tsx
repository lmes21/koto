interface ErrorMessageProps {
  message: string
  onRetry: () => void
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="rounded-3xl border border-down/30 bg-down/10 p-8 text-center"
    >
      <p className="font-medium text-down">Algo ha salido mal</p>
      <p className="mt-1 text-sm text-ink-muted">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-full border border-line bg-surface px-5 py-2 text-sm transition hover:border-zinc-600"
      >
        Reintentar
      </button>
    </div>
  )
}