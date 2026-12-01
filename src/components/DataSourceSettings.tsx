import { useRef, useState, type FormEvent } from 'react'
import { useDataSource } from '../context/dataSourceContext'
import { isValidToken } from '../services/tokenStorage'

export function DataSourceSettings() {
  const { provider, isRemembered, connect, disconnect } = useDataSource()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [token, setToken] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isLive = provider.kind === 'tiingo'

  const reset = () => {
    setToken('')
    setRemember(false)
    setError(null)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const clean = token.trim()
    if (!isValidToken(clean)) {
      setError(
        'El token no tiene un formato válido. Cópialo de nuevo desde tu cuenta de Tiingo.',
      )
      return
    }
    connect(clean, remember)
    dialogRef.current?.close()
  }

  const handleDisconnect = () => {
    disconnect()
    dialogRef.current?.close()
  }

  const secondaryButton =
    'rounded-full border border-line bg-surface-raised px-5 py-2 text-sm transition hover:border-zinc-600'

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition ${isLive
            ? 'border-up/40 text-up hover:border-up'
            : 'border-line text-ink-muted hover:border-zinc-600 hover:text-ink'
          }`}
      >
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full ${isLive ? 'bg-up' : 'bg-amber-300'}`}
        />
        {isLive ? 'Datos reales · Tiingo' : 'Modo demo'}
      </button>

      <dialog
        ref={dialogRef}
        onClose={reset}
        aria-labelledby="datasource-title"
        className="m-auto w-[min(92vw,28rem)] rounded-3xl border border-line bg-surface p-6 text-ink backdrop:bg-black/70"
      >
        <h2 id="datasource-title" className="text-lg font-semibold">
          Fuente de datos
        </h2>

        {isLive ? (
          <div className="mt-4 space-y-4">
            <p className="text-sm text-ink-muted">
              Conectado a Tiingo. Tu token está guardado{' '}
              {isRemembered
                ? 'en este dispositivo.'
                : 'solo hasta que cierres la pestaña.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDisconnect}
                className="rounded-full border border-down/40 bg-down/10 px-5 py-2 text-sm font-medium text-down transition hover:bg-down/20"
              >
                Desconectar y borrar token
              </button>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className={secondaryButton}
              >
                Cerrar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <p className="text-sm text-ink-muted">
              Ahora mismo ves <strong className="text-ink">datos de ejemplo</strong>.
              Para ver datos reales, usa tu propio token gratuito de{' '}
              <a
                href="https://www.tiingo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-up underline"
              >
                Tiingo
              </a>
              .
            </p>

            <div>
              <label htmlFor="tiingo-token" className="text-sm font-medium">
                Token de Tiingo
              </label>
              <input
                id="tiingo-token"
                name="tiingo-token"
                type="password"
                value={token}
                onChange={(event) => setToken(event.target.value)}
                autoComplete="off"
                spellCheck={false}
                aria-invalid={error !== null}
                className="mt-1 w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm focus:border-up focus:outline-none focus:ring-1 focus:ring-up"
              />
            </div>

            <label className="flex items-start gap-2 text-sm text-ink-muted">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="mt-1 accent-up"
              />
              <span>
                Recordar en este dispositivo. Si no, se borra al cerrar la
                pestaña. No lo marques en un ordenador compartido.
              </span>
            </label>

            {error && (
              <p role="alert" className="text-sm text-down">
                {error}
              </p>
            )}

            <p className="text-xs text-ink-muted">
              Tu token se guarda solo en este navegador. Al pedir datos pasa por
              una función de Koto que lo reenvía a Tiingo en ese momento, sin
              guardarlo ni registrarlo.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-full bg-up px-5 py-2 text-sm font-medium text-canvas transition hover:brightness-110"
              >
                Conectar
              </button>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className={secondaryButton}
              >
                Cancelar
              </button>
            </div>
          </form>
        )}
      </dialog>
    </>
  )
}