import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './portal/AuthContext'
import { ProtectedRoute } from './portal/ProtectedRoute'
import LandingPage from './landing/LandingPage'
import LoginPage from './portal/LoginPage'
import PortalLayout from './portal/PortalLayout'
import Dashboard from './portal/Dashboard'
import ServicesPage from './portal/ServicesPage'
import InvoicesPage from './portal/InvoicesPage'
import SupportPage from './portal/SupportPage'
import ProfilePage from './portal/ProfilePage'
import SpeedtestPage from './portal/SpeedtestPage'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Landing page */}
          <Route path="/" element={<LandingPage />} />

          {/* Portal login */}
          <Route path="/portal/login" element={<LoginPage />} />

          {/* Protected portal routes */}
          <Route path="/portal" element={
            <ProtectedRoute>
              <PortalLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/portal/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="invoices" element={<InvoicesPage />} />
            <Route path="support" element={<SupportPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="speedtest" element={<SpeedtestPage />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  )
}

export default App
