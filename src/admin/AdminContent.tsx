import { useState } from 'react'
import './admin.css'

interface Promotion {
  id: number
  title: string
  description: string
  active: boolean
  dateFrom: string
  dateTo: string
  color: string
}

interface PackageItem {
  id: number
  name: string
  speed: string
  price: string
  tech: string
}

const initialPromos: Promotion[] = [
  { id: 1, title: 'Instalacja gratis!', description: 'Podłączenie światłowodu za 0 zł przy umowie 24 miesiące', active: true, dateFrom: '2026-01-01', dateTo: '2026-06-30', color: '#22C55E' },
  { id: 2, title: 'Polecamy znajomego', description: 'Polecisz nas? Dostaniesz miesiąc internetu za darmo!', active: false, dateFrom: '2026-04-01', dateTo: '2026-12-31', color: '#F59E0B' },
  { id: 3, title: 'Wiosenna promocja IPTV', description: 'Telewizja IPTV za 1 zł przez pierwszy miesiąc', active: true, dateFrom: '2026-03-01', dateTo: '2026-05-31', color: '#1E90FF' },
]

const initialPackages: PackageItem[] = [
  { id: 1, name: 'Internet Radiowy', speed: '20/4 Mb/s', price: '40', tech: 'Radio 5GHz' },
  { id: 2, name: 'Światłowód START', speed: '150/50 Mb/s', price: '40', tech: 'FTTH' },
  { id: 3, name: 'Światłowód MAX', speed: '250/50 Mb/s', price: '60', tech: 'FTTH' },
]

export default function AdminContent() {
  const [tab, setTab] = useState<'promos' | 'packages' | 'banners'>('promos')
  const [promos, setPromos] = useState(initialPromos)
  const [packages, setPackages] = useState(initialPackages)
  const [saved, setSaved] = useState(false)

  const togglePromo = (id: number) => {
    setPromos(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p))
  }

  const updatePackagePrice = (id: number, newPrice: string) => {
    setPackages(prev => prev.map(p => p.id === id ? { ...p, price: newPrice } : p))
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="admin-content-page">
      <h1 className="page-title">Zarządzanie treścią</h1>

      {/* Tabs */}
      <div className="admin-tabs">
        <button className={`admin-tab${tab === 'promos' ? ' active' : ''}`} onClick={() => setTab('promos')}>🏷️ Promocje</button>
        <button className={`admin-tab${tab === 'packages' ? ' active' : ''}`} onClick={() => setTab('packages')}>📦 Cennik</button>
        <button className={`admin-tab${tab === 'banners' ? ' active' : ''}`} onClick={() => setTab('banners')}>📢 Banery</button>
      </div>

      {/* Promotions */}
      {tab === 'promos' && (
        <div className="admin-promos">
          {promos.map((promo) => (
            <div key={promo.id} className={`admin-promo-card${promo.active ? ' active' : ''}`}>
              <div className="promo-color-bar" style={{ background: promo.color }} />
              <div className="promo-info">
                <div className="promo-title">{promo.title}</div>
                <div className="promo-desc">{promo.description}</div>
                <div className="promo-dates">{promo.dateFrom} — {promo.dateTo}</div>
              </div>
              <div className="promo-toggle-wrap">
                <label className="switch">
                  <input type="checkbox" checked={promo.active} onChange={() => togglePromo(promo.id)} />
                  <span className="switch-slider" />
                </label>
                <span className="promo-toggle-label">{promo.active ? 'Aktywna' : 'Wyłączona'}</span>
              </div>
            </div>
          ))}
          <button className="btn btn-outline" style={{ marginTop: '1rem' }}>+ Dodaj promocję</button>
        </div>
      )}

      {/* Packages / Pricing */}
      {tab === 'packages' && (
        <div className="admin-packages-edit">
          <p className="admin-hint">Zmień cenę pakietu i kliknij "Zapisz". Zmiana pojawi się na stronie głównej natychmiast.</p>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Nazwa</th>
                  <th>Prędkość</th>
                  <th>Technologia</th>
                  <th>Cena (zł/mies)</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((pkg) => (
                  <tr key={pkg.id}>
                    <td className="bold">{pkg.name}</td>
                    <td>{pkg.speed}</td>
                    <td>{pkg.tech}</td>
                    <td>
                      <input
                        type="number"
                        className="inline-edit"
                        value={pkg.price}
                        onChange={(e) => updatePackagePrice(pkg.id, e.target.value)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="btn btn-primary" onClick={handleSave} style={{ marginTop: '1rem' }}>
            {saved ? '✓ Zapisano!' : 'Zapisz zmiany'}
          </button>
        </div>
      )}

      {/* Banners */}
      {tab === 'banners' && (
        <div className="admin-banners">
          <div className="admin-banner-card">
            <div className="banner-type">Hero — Główne hasło</div>
            <div className="form-field">
              <label>Tytuł</label>
              <input type="text" defaultValue="Szybki Internet dla Leżajska" />
            </div>
            <div className="form-field">
              <label>Podtytuł</label>
              <input type="text" defaultValue="Światłowód i internet radiowy. Działamy od 1994 roku." />
            </div>
            <label className="pref-item" style={{ marginTop: '0.5rem' }}>
              <div>
                <div className="pref-title">Widoczny</div>
              </div>
              <input type="checkbox" className="toggle" defaultChecked />
            </label>
          </div>

          <div className="admin-banner-card info-banner">
            <div className="banner-type">Baner informacyjny</div>
            <div className="form-field">
              <label>Treść</label>
              <input type="text" defaultValue="Planowana przerwa techniczna: 10 kwietnia, godz. 2:00-4:00" />
            </div>
            <label className="pref-item" style={{ marginTop: '0.5rem' }}>
              <div>
                <div className="pref-title">Widoczny</div>
              </div>
              <input type="checkbox" className="toggle" />
            </label>
          </div>

          <div className="admin-banner-card alert-banner">
            <div className="banner-type">⚠️ Baner awaryjny</div>
            <div className="form-field">
              <label>Treść</label>
              <input type="text" defaultValue="Awaria sieci w rejonie ul. Kościuszki. Pracujemy nad naprawą." />
            </div>
            <label className="pref-item" style={{ marginTop: '0.5rem' }}>
              <div>
                <div className="pref-title">Widoczny</div>
              </div>
              <input type="checkbox" className="toggle" />
            </label>
          </div>

          <button className="btn btn-primary" onClick={handleSave} style={{ marginTop: '1rem' }}>
            {saved ? '✓ Zapisano!' : 'Zapisz zmiany'}
          </button>
        </div>
      )}
    </div>
  )
}
