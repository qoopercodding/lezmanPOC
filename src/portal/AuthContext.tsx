import { createContext, useContext, useState, type ReactNode } from 'react'

interface User {
  name: string
  email: string
  clientNumber: string
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => boolean
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

const MOCK_USER: User = {
  name: 'Jan Kowalski',
  email: 'klient@lezman.pl',
  clientNumber: '12345',
}

function getInitialUser(): User | null {
  if (sessionStorage.getItem('lezman_portal_auth') === 'true') {
    return MOCK_USER
  }
  return null
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(getInitialUser)

  const login = (username: string, password: string): boolean => {
    if (
      (username === 'klient@lezman.pl' || username === '12345') &&
      password === 'demo2026'
    ) {
      sessionStorage.setItem('lezman_portal_auth', 'true')
      setUser(MOCK_USER)
      return true
    }
    return false
  }

  const logout = () => {
    sessionStorage.removeItem('lezman_portal_auth')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
