import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './portal/AuthContext'
import { ProtectedRoute } from './portal/ProtectedRoute'
import LandingPage from './landing/LandingPage'
import LoginPage from './portal/LoginPage'
import PortalLayout from './portal/PortalLayout'
import Dashboard from './portal/Dashboard'
import Placeholder from './portal/Placeholder'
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
            <Route path="services" element={<Placeholder />} />
            <Route path="invoices" element={<Placeholder />} />
            <Route path="support" element={<Placeholder />} />
            <Route path="profile" element={<Placeholder />} />
            <Route path="speedtest" element={<Placeholder />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  )
}

export default App
