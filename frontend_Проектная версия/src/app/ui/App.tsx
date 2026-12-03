import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../../entities/user/model/ui/auth.tsx'
import { StoreProvider } from '../model/ui/store.tsx'
import { Toast } from '../../widgets/toast/ui/toast.tsx'
import { CatalogPage } from '../../pages/catalog-page'
import { LoginPage } from '../../pages/login-page'
import './styles.css'

export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toast />
      </StoreProvider>
    </AuthProvider>
  )
}
