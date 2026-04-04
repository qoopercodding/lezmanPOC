import { useState } from 'react'
import './portal.css'

const availablePackages = [
  { name: 'Internet Radiowy 20/4', speed: '20/4 Mb/s', price: '40 zł/mies', tech: 'Radio 5GHz' },
  { name: 'Światłowód START 150/50', speed: '150/50 Mb/s', price: '40 zł/mies', tech: 'FTTH' },
  { name: 'Światłowód MAX 250/50', speed: '250/50 Mb/s', price: '60 zł/mies', tech: 'FTTH' },
]

export default function ServicesPage() {
  const [showModal, setShowModal] = useState(false)
  const [requestSent, setRequestSent] = useState(false)

  const handleChange = () => {
    setRequestSent(true)
    setTimeout(() => {
      setShowModal(false)
      setRequestSent(false)
    }, 3000)
  }

  return (
    <div className="services-page">
      <h1 className="page-title">Moje usługi</h1>

      {/* Main service card */}
      <div className="service-main-card">
        <div className="service-status-row">
          <span className="service-status active">AKTYWNA</span>
          <span className="service-contract">Umowa do: 28.02.2027</span>
        </div>

        <div className="service-details">
          <div className="service-detail-block">
            <div className="service-detail-label">Pakiet</div>
            <div className="service-detail-value large">Światłowód START</div>
          </div>
          <div className="service-detail-block">
            <div className="service-detail-label">Prędkość</div>
            <div className="service-detail-value accent">150/50 Mb/s</div>
          </div>
          <div className="service-detail-block">
            <div className="service-detail-label">Technologia</div>
            <div className="service-detail-value">FTTH (światłowód do domu)</div>
          </div>
          <div className="service-detail-block">
            <div className="service-detail-label">Cena</div>
            <div className="service-detail-value accent">40,00 zł / miesiąc</div>
          </div>
          <div className="service-detail-block">
            <div className="service-detail-label">Data aktywacji</div>
            <div className="service-detail-value">1 marca 2024</div>
          </div>
          <div className="service-detail-block">
            <div className="service-detail-label">Adres instalacji</div>
            <div className="service-detail-value">ul. Mickiewicza 12/3, 37-300 Leżajsk</div>
          </div>
        </div>

        <div className="service-actions">
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>Zmień pakiet</button>
          <button className="btn btn-outline">Przedłuż umowę</button>
        </div>
      </div>

      {/* Service history */}
      <div className="service-history">
        <h2>Historia usługi</h2>
        <ul className="service-history-list">
          <li><span className="sh-date">01.03.2024</span> <span className="sh-text">Aktywacja: Światłowód START 150/50 Mb/s</span></li>
          <li><span className="sh-date">01.03.2024</span> <span className="sh-text">Instalacja bezpłatna (umowa 24 msc)</span></li>
          <li><span className="sh-date">28.02.2024</span> <span className="sh-text">Podpisanie umowy nr LEZ/2024/0345</span></li>
        </ul>
      </div>

      {/* IPTV addon */}
      <div className="service-addon-card">
        <div className="addon-info">
          <h3>📺 Telewizja IPTV</h3>
          <p>Dodaj telewizję internetową do swojego pakietu — od 30 zł/mies</p>
        </div>
        <a href="#/portal/support" className="btn btn-outline btn-sm">Zapytaj o IPTV</a>
      </div>

      {/* Change package modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => !requestSent && setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Zmień pakiet</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            {requestSent ? (
              <div className="modal-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                <p>Prośba o zmianę pakietu została wysłana. Nasz pracownik skontaktuje się z Tobą.</p>
              </div>
            ) : (
              <div className="modal-packages">
                {availablePackages.map((pkg) => {
                  const isCurrent = pkg.name === 'Światłowód START 150/50'
                  return (
                    <div key={pkg.name} className={`modal-package${isCurrent ? ' current' : ''}`}>
                      <div>
                        <div className="modal-pkg-name">{pkg.name}</div>
                        <div className="modal-pkg-tech">{pkg.tech} — {pkg.speed}</div>
                      </div>
                      <div className="modal-pkg-right">
                        <div className="modal-pkg-price">{pkg.price}</div>
                        {isCurrent ? (
                          <span className="modal-pkg-current">Obecny</span>
                        ) : (
                          <button className="btn btn-primary btn-sm" onClick={handleChange}>Wybierz</button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
