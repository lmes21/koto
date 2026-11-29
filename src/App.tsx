import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { DataSourceProvider } from './context/DataSourceProvider'
import { HomePage } from './pages/HomePage'

const StockDetailPage = lazy(() =>
  import('./pages/StockDetailPage').then((module) => ({
    default: module.StockDetailPage,
  })),
)

function App() {
  return (
    <DataSourceProvider>
      <BrowserRouter>
        <Suspense
          fallback={
            <div
              role="status"
              className="min-h-screen bg-slate-950 p-8 text-center text-slate-400"
            >
              Cargando…
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/stock/:symbol" element={<StockDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </DataSourceProvider>
  )
}

export default App