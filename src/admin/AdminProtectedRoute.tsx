import { Navigate } from 'react-router-dom'
import { useAdminAuth } from './AdminAuthContext'
import type { ReactNode } from 'react'

export function AdminProtectedRoute({ children }: { children: ReactNode }) {
  const { isAdmin } = useAdminAuth()
  if (!isAdmin) return <Navigate to="/admin/login" replace />
  return <>{children}</>
}
