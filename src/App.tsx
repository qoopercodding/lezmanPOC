import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './portal/AuthContext'
import { AdminAuthProvider } from './admin/AdminAuthContext'
import { ToastProvider } from './ToastContext'
import { PriceProvider } from './PriceContext'
import { ProtectedRoute } from './portal/ProtectedRoute'
import { AdminProtectedRoute } from './admin/AdminProtectedRoute'
import LandingPage from './landing/LandingPage'
// Portal
import LoginPage from './portal/LoginPage'
import PortalLayout from './portal/PortalLayout'
import Dashboard from './portal/Dashboard'
import ServicesPage from './portal/ServicesPage'
import InvoicesPage from './portal/InvoicesPage'
import SupportPage from './portal/SupportPage'
import ProfilePage from './portal/ProfilePage'
import SpeedtestPage from './portal/SpeedtestPage'
// Admin
import AdminLoginPage from './admin/AdminLoginPage'
import AdminLayout from './admin/AdminLayout'
import AdminDashboard from './admin/AdminDashboard'
import AdminInquiries from './admin/AdminInquiries'
import AdminTickets from './admin/AdminTickets'
import AdminContent from './admin/AdminContent'
import AdminClients from './admin/AdminClients'
import './App.css'

function App() {
  return (
    <PriceProvider>
    <ToastProvider>
    <AuthProvider>
      <AdminAuthProvider>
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

            {/* Admin login */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Admin routes */}
            <Route path="/admin" element={
              <AdminProtectedRoute>
                <AdminLayout />
              </AdminProtectedRoute>
            }>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="inquiries" element={<AdminInquiries />} />
              <Route path="tickets" element={<AdminTickets />} />
              <Route path="content" element={<AdminContent />} />
              <Route path="clients" element={<AdminClients />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </HashRouter>
      </AdminAuthProvider>
    </AuthProvider>
    </ToastProvider>
    </PriceProvider>
  )
}

export default App
