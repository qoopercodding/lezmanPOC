import { useState } from 'react'
import { usePrices } from '../PriceContext'
import { useToast } from '../ToastContext'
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

const initialPromos: Promotion[] = [
  { id: 1, title: 'Instalacja gratis!', description: 'Podłączenie światłowodu za 0 zł przy umowie 24 miesiące', active: true, dateFrom: '2026-01-01', dateTo: '2026-06-30', color: '#22C55E' },
  { id: 2, title: 'Polecamy znajomego', description: 'Polecisz nas? Dostaniesz miesiąc internetu za darmo!', active: false, dateFrom: '2026-04-01', dateTo: '2026-12-31', color: '#F59E0B' },
  { id: 3, title: 'Wiosenna promocja IPTV', description: 'Telewizja IPTV za 1 zł przez pierwszy miesiąc', active: true, dateFrom: '2026-03-01', dateTo: '2026-05-31', color: '#1E90FF' },
]

export default function AdminContent() {
  const [tab, setTab] = useState<'promos' | 'packages' | 'banners' | 'hero'>('promos')
  const [promos, setPromos] = useState(initialPromos)
  const { prices, setPrices } = usePrices()
  const { showToast } = useToast()

  const togglePromo = (id: number) => {
    setPromos(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p))
  }

  const handleSave = () => {
    showToast('Zmiany opublikowane na stronie głównej', 'success')
  }

  return (
    <div className="admin-content-page">
      <h1 className="page-title">Zarządzanie treścią</h1>

      <div className="admin-tabs">
        <button className={`admin-tab${tab === 'promos' ? ' active' : ''}`} onClick={() => setTab('promos')}>🏷️ Promocje</button>
        <button className={`admin-tab${tab === 'packages' ? ' active' : ''}`} onClick={() => setTab('packages')}>📦 Cennik</button>
        <button className={`admin-tab${tab === 'hero' ? ' active' : ''}`} onClick={() => setTab('hero')}>🏠 Hero</button>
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

      {/* Packages / Pricing with live preview */}
      {tab === 'packages' && (
        <div className="admin-packages-edit">
          <p className="admin-hint">Zmień cenę pakietu i kliknij "Zapisz i opublikuj". Zmiana pojawi się na stronie głównej natychmiast.</p>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Nazwa</th>
                  <th>Prędkość</th>
                  <th>Technologia</th>
                  <th>Cena (zł/mies)</th>
                  <th>Podgląd</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="bold">Internet Radiowy</td>
                  <td>20/4 Mb/s</td>
                  <td>Radio 5GHz</td>
                  <td>
                    <input type="number" className="inline-edit" value={prices.radio} onChange={(e) => setPrices({ radio: Number(e.target.value) })} />
                  </td>
                  <td><span className="price-preview">{prices.radio} zł/mies</span></td>
                </tr>
                <tr>
                  <td className="bold">Światłowód START</td>
                  <td>150/50 Mb/s</td>
                  <td>FTTH</td>
                  <td>
                    <input type="number" className="inline-edit" value={prices.fiber150} onChange={(e) => setPrices({ fiber150: Number(e.target.value) })} />
                  </td>
                  <td><span className="price-preview">{prices.fiber150} zł/mies</span></td>
                </tr>
                <tr>
                  <td className="bold">Światłowód MAX</td>
                  <td>250/50 Mb/s</td>
                  <td>FTTH</td>
                  <td>
                    <input type="number" className="inline-edit" value={prices.fiber250} onChange={(e) => setPrices({ fiber250: Number(e.target.value) })} />
                  </td>
                  <td><span className="price-preview">{prices.fiber250} zł/mies</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <button className="btn btn-primary" onClick={handleSave} style={{ marginTop: '1rem' }}>
            Zapisz i opublikuj
          </button>
        </div>
      )}

      {/* Hero edit */}
      {tab === 'hero' && (
        <div className="admin-hero-edit">
          <p className="admin-hint">Edytuj nagłówek strony głównej. Zmiany widoczne natychmiast.</p>
          <div className="form-field">
            <label>Headline</label>
            <input type="text" value={prices.heroTitle} onChange={(e) => setPrices({ heroTitle: e.target.value })} />
          </div>
          <div className="form-field">
            <label>Podtytuł</label>
            <input type="text" value={prices.heroSubtitle} onChange={(e) => setPrices({ heroSubtitle: e.target.value })} />
          </div>
          <button className="btn btn-primary" onClick={handleSave} style={{ marginTop: '1rem' }}>
            Zapisz i opublikuj
          </button>
        </div>
      )}

      {/* Banners */}
      {tab === 'banners' && (
        <div className="admin-banners">
          <div className="admin-banner-card">
            <div className="banner-type">Baner informacyjny</div>
            <div className="form-field">
              <label>Treść</label>
              <input type="text" defaultValue="Planowana przerwa techniczna: 10 kwietnia, godz. 2:00-4:00" />
            </div>
            <label className="pref-item" style={{ marginTop: '0.5rem' }}>
              <div><div className="pref-title">Widoczny</div></div>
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
              <div><div className="pref-title">Widoczny</div></div>
              <input type="checkbox" className="toggle" />
            </label>
          </div>

          <button className="btn btn-primary" onClick={handleSave} style={{ marginTop: '1rem' }}>
            Zapisz i opublikuj
          </button>
        </div>
      )}
    </div>
  )
}
