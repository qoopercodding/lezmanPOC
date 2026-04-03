import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import './portal.css'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Simulate network delay
    setTimeout(() => {
      const ok = login(username, password)
      if (ok) {
        navigate('/portal/dashboard')
      } else {
        setError('Nieprawidłowy login lub hasło. Spróbuj: klient@lezman.pl / demo2026')
      }
      setLoading(false)
    }, 600)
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
            <h1>Portal Klienta</h1>
            <p>Zaloguj się do swojego konta</p>
          </div>

          {error && <div className="login-error">{error}</div>}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-field">
              <label htmlFor="login-user">Login</label>
              <input
                id="login-user"
                type="text"
                placeholder="Numer klienta lub email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="login-pass">Hasło</label>
              <input
                id="login-pass"
                type="password"
                placeholder="Twoje hasło"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="login-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span className="checkmark" />
                Zapamiętaj mnie
              </label>
              <a href="#" className="forgot-link" onClick={(e) => e.preventDefault()}>
                Zapomniałem hasła
              </a>
            </div>

            <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
              {loading ? (
                <span className="login-spinner" />
              ) : (
                'Zaloguj się'
              )}
            </button>
          </form>

          <div className="login-footer">
            <p>
              Nie masz konta?{' '}
              <a href="#/contact" className="signup-link">Skontaktuj się z nami</a>
            </p>
          </div>

          <div className="login-demo-hint">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
            Demo: <code>klient@lezman.pl</code> / <code>demo2026</code>
          </div>
        </div>
      </div>
    </div>
  )
}
