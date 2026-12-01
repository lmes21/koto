import { Suspense } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import { DataSourceSettings } from './DataSourceSettings'
import { Watchlist } from './Watchlist'

function Logo() {
    return (
        <Link to="/" className="flex items-center gap-3 rounded-xl">
            <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-raised text-up"
            >
                <svg viewBox="0 0 32 32" className="h-6 w-6">
                    <path
                        d="M8 22 L14 14 L18 18 L25 9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </span>
            <span className="text-xl font-semibold tracking-tight">Koto</span>
        </Link>
    )
}

const linkBase = 'flex items-center gap-3 rounded-2xl px-3 py-2 text-sm transition'
const linkIdle = 'text-ink-muted hover:bg-surface-raised hover:text-ink'

export function AppShell() {
    return (
        <div className="min-h-screen bg-canvas text-ink lg:flex">
            <aside className="hidden w-64 shrink-0 flex-col gap-8 border-r border-line p-5 lg:sticky lg:top-0 lg:flex lg:h-screen lg:overflow-y-auto">
                <Logo />

                <nav aria-label="Principal" className="space-y-1">
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            `${linkBase} ${isActive ? 'bg-surface-raised text-ink' : linkIdle}`
                        }
                    >
                        Panel
                    </NavLink>
                    <a
                        href="https://github.com/lmes21/koto"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${linkBase} ${linkIdle}`}
                    >
                        Código en GitHub <span aria-hidden="true">↗</span>
                    </a>
                </nav>

                <Watchlist />
            </aside>

            <div className="min-w-0 flex-1">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
                    <div className="lg:hidden">
                        <Logo />
                    </div>
                    <div className="ml-auto">
                        <DataSourceSettings />
                    </div>
                </div>

                <main>
                    <Suspense
                        fallback={
                            <div role="status" className="p-8 text-center text-ink-muted">
                                Cargando…
                            </div>
                        }
                    >
                        <Outlet />
                    </Suspense>
                </main>
            </div>
        </div>
    )
}