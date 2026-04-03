import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdminAuth } from './AdminAuthContext'
import './admin.css'

export default function AdminLoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAdminAuth()
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      if (login(username, password)) {
        navigate('/admin/dashboard')
      } else {
        setError('Nieprawidłowy login lub hasło')
      }
      setLoading(false)
    }, 500)
  }

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="login-fiber-1" />
        <div className="login-fiber-2" />
        <div className="login-grid-overlay" />
      </div>
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <a href="#/" className="login-logo">LEZMAN<span className="dot">.</span></a>
            <h1>Panel Administratora</h1>
            <p>Logowanie dla pracowników</p>
          </div>

          {error && <div className="login-error">{error}</div>}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-field">
              <label htmlFor="admin-user">Login</label>
              <input id="admin-user" type="text" placeholder="Nazwa użytkownika" value={username} onChange={(e) => setUsername(e.target.value)} autoFocus required />
            </div>
            <div className="form-field">
              <label htmlFor="admin-pass">Hasło</label>
              <input id="admin-pass" type="password" placeholder="Hasło" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
              {loading ? <span className="login-spinner" /> : 'Zaloguj się'}
            </button>
          </form>

          <div className="login-demo-hint">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            Demo: <code>admin</code> / <code>lezman2026!</code>
          </div>
        </div>
      </div>
    </div>
  )
}
