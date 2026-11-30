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
    'rounded-lg bg-slate-800 px-4 py-2 text-sm transition hover:bg-slate-700'

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${
          isLive
            ? 'border-emerald-700 text-emerald-300 hover:border-emerald-500'
            : 'border-slate-700 text-slate-300 hover:border-slate-500'
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full ${
            isLive ? 'bg-emerald-400' : 'bg-amber-400'
          }`}
        />
        {isLive ? 'Datos reales · Tiingo' : 'Modo demo'}
      </button>

      <dialog
        ref={dialogRef}
        onClose={reset}
        aria-labelledby="datasource-title"
        className="m-auto w-[min(92vw,28rem)] rounded-2xl border border-slate-700 bg-slate-900 p-6 text-slate-100 backdrop:bg-black/60"
      >
        <h2 id="datasource-title" className="text-lg font-semibold">
          Fuente de datos
        </h2>

        {isLive ? (
          <div className="mt-4 space-y-4">
            <p className="text-sm text-slate-300">
              Conectado a Tiingo. Tu token está guardado{' '}
              {isRemembered
                ? 'en este dispositivo.'
                : 'solo hasta que cierres la pestaña.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDisconnect}
                className="rounded-lg bg-rose-500/90 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-500"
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
            <p className="text-sm text-slate-300">
              Ahora mismo ves <strong>datos de ejemplo</strong>. Para ver datos
              reales, usa tu propio token gratuito de{' '}
              <a
                href="https://www.tiingo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 underline"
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
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="mt-1"
              />
              <span>
                Recordar en este dispositivo. Si no, se borra al cerrar la
                pestaña. No lo marques en un ordenador compartido.
              </span>
            </label>

            {error && (
              <p role="alert" className="text-sm text-rose-400">
                {error}
              </p>
            )}

            <p className="text-xs text-slate-500">
              Tu token se guarda solo en este navegador. Al pedir datos pasa por
              una función de Koto que lo reenvía a Tiingo en ese momento, sin
              guardarlo ni registrarlo.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-sky-400"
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