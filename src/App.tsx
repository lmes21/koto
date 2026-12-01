import { lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AppShell } from './components/AppShell'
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
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/stock/:symbol" element={<StockDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataSourceProvider>
  )
}

export default App