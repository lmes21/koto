import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { DataSourceProvider } from './context/DataSourceProvider'
import { HomePage } from './pages/HomePage'
import { StockDetailPage } from './pages/StockDetailPage'

function App() {
  return (
    <DataSourceProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/stock/:symbol" element={<StockDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </DataSourceProvider>
  )
}

export default App