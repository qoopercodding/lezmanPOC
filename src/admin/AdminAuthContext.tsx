import { createContext, useContext, useState, type ReactNode } from 'react'

interface AdminUser {
  name: string
  role: string
}

interface AdminAuthContextType {
  admin: AdminUser | null
  login: (username: string, password: string) => boolean
  logout: () => void
  isAdmin: boolean
}

const AdminAuthContext = createContext<AdminAuthContextType | null>(null)

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null)

  const login = (username: string, password: string): boolean => {
    if (username === 'admin' && password === 'lezman2026!') {
      setAdmin({ name: 'Administrator', role: 'admin' })
      return true
    }
    return false
  }

  const logout = () => setAdmin(null)

  return (
    <AdminAuthContext.Provider value={{ admin, login, logout, isAdmin: !!admin }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider')
  return ctx
}
