import { useState, useRef } from 'react'
import type { FormEvent } from 'react'
import { useAuth } from './AuthContext'
import { useToast } from '../ToastContext'
import './portal.css'

export default function ProfilePage() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const newPassRef = useRef<HTMLInputElement>(null)
  const confirmPassRef = useRef<HTMLInputElement>(null)
  const [saved, setSaved] = useState(false)
  const [passChanged, setPassChanged] = useState(false)

  const handleSave = (e: FormEvent) => {
    e.preventDefault()
    setSaved(true)
    showToast('Dane zostały zaktualizowane', 'success')
    setTimeout(() => setSaved(false), 2500)
  }

  const handlePassChange = (e: FormEvent) => {
    e.preventDefault()
    const newPass = newPassRef.current?.value || ''
    const confirm = confirmPassRef.current?.value || ''
    if (newPass !== confirm) {
      showToast('Hasła nie są identyczne', 'error')
      return
    }
    if (newPass.length < 8) {
      showToast('Hasło musi mieć minimum 8 znaków', 'error')
      return
    }
    setPassChanged(true)
    showToast('Hasło zostało zmienione', 'success')
    setTimeout(() => setPassChanged(false), 2500)
  }

  return (
    <div className="profile-page">
      <h1 className="page-title">Mój profil</h1>

      <div className="profile-grid">
        {/* Personal data */}
        <div className="profile-section">
          <h2>Dane osobowe</h2>
          <form onSubmit={handleSave}>
            <div className="form-field">
              <label>Imię i nazwisko</label>
              <input type="text" defaultValue={user?.name || 'Jan Kowalski'} />
            </div>
            <div className="form-field">
              <label>Email</label>
              <input type="email" defaultValue={user?.email || 'klient@lezman.pl'} />
            </div>
            <div className="form-field">
              <label>Telefon</label>
              <input type="tel" defaultValue="+48 601 234 567" />
            </div>
            <div className="form-field">
              <label>Adres instalacji</label>
              <input type="text" value="ul. Mickiewicza 12/3, 37-300 Leżajsk" disabled />
              <span className="field-hint">Zmiana adresu tylko poprzez kontakt z biurem</span>
            </div>
            <button type="submit" className="btn btn-primary">
              {saved ? '✓ Zapisano' : 'Zapisz zmiany'}
            </button>
          </form>
        </div>

        {/* Password change */}
        <div className="profile-section">
          <h2>Zmiana hasła</h2>
          <form onSubmit={handlePassChange}>
            <div className="form-field">
              <label>Obecne hasło</label>
              <input type="password" placeholder="Wpisz obecne hasło" />
            </div>
            <div className="form-field">
              <label>Nowe hasło</label>
              <input type="password" placeholder="Minimum 8 znaków" ref={newPassRef} />
            </div>
            <div className="form-field">
              <label>Potwierdź nowe hasło</label>
              <input type="password" placeholder="Powtórz nowe hasło" ref={confirmPassRef} />
            </div>
            <button type="submit" className="btn btn-primary">
              {passChanged ? '✓ Hasło zmienione' : 'Zmień hasło'}
            </button>
          </form>
        </div>

        {/* Notification preferences */}
        <div className="profile-section full-width">
          <h2>Preferencje powiadomień</h2>
          <div className="pref-grid">
            <label className="pref-item">
              <div>
                <div className="pref-title">Nowa faktura</div>
                <div className="pref-desc">Powiadomienie email o nowej fakturze</div>
              </div>
              <input type="checkbox" className="toggle" defaultChecked />
            </label>
            <label className="pref-item">
              <div>
                <div className="pref-title">SMS o fakturze</div>
                <div className="pref-desc">SMS z przypomnieniem o płatności</div>
              </div>
              <input type="checkbox" className="toggle" defaultChecked />
            </label>
            <label className="pref-item">
              <div>
                <div className="pref-title">Awarie i przerwy techniczne</div>
                <div className="pref-desc">Powiadomienie o planowanych pracach</div>
              </div>
              <input type="checkbox" className="toggle" defaultChecked />
            </label>
            <label className="pref-item">
              <div>
                <div className="pref-title">Newsletter</div>
                <div className="pref-desc">Informacje o nowych usługach i promocjach</div>
              </div>
              <input type="checkbox" className="toggle" />
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}
