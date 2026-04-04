import { useAuth } from './AuthContext'
import './portal.css'

function StatCard({ icon, title, value, subtitle, accent }: {
  icon: string
  title: string
  value: string
  subtitle: string
  accent?: string
}) {
  return (
    <div className="dash-card">
      <div className="dash-card-icon" style={accent ? { color: accent, background: `${accent}15` } : undefined}>
        <DashIcon name={icon} />
      </div>
      <div className="dash-card-info">
        <div className="dash-card-title">{title}</div>
        <div className="dash-card-value">{value}</div>
        <div className="dash-card-sub">{subtitle}</div>
      </div>
    </div>
  )
}

function DashIcon({ name }: { name: string }) {
  switch (name) {
    case 'wifi':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
    case 'wallet':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
    case 'speed':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
    case 'ticket':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
    default:
      return null
  }
}

export default function Dashboard() {
  const { user } = useAuth()
  const firstName = user?.name.split(' ')[0] || 'Kliencie'

  return (
    <div className="dashboard">
      {/* Welcome banner */}
      <div className="dash-welcome">
        <div className="dash-welcome-content">
          <h1>Dzień dobry, {firstName}!</h1>
          <p>Twoja usługa działa prawidłowo. Wszystko w porządku.</p>
        </div>
        <div className="dash-welcome-status">
          <div className="dash-status-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            Wszystko OK
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="dash-grid">
        <StatCard
          icon="wifi"
          title="Twoja usługa"
          value="Światłowód 150/50 Mb/s"
          subtitle="Aktywna od 1 marca 2024"
          accent="#22C55E"
        />
        <StatCard
          icon="wallet"
          title="Saldo"
          value="0,00 zł"
          subtitle="Następna faktura: 1 maja 2026"
          accent="#1E90FF"
        />
        <StatCard
          icon="speed"
          title="Prędkość"
          value="148 / 47 Mb/s"
          subtitle="Ostatni test: pobieranie / wysyłanie"
          accent="#F59E0B"
        />
        <StatCard
          icon="ticket"
          title="Zgłoszenia"
          value="Brak aktywnych"
          subtitle="Ostatnie: rozwiązane 12.03.2026"
          accent="#8B5CF6"
        />
      </div>

      {/* Network status */}
      <div className="dash-network-status">
        <div className="network-status-dot green" />
        <span className="network-status-text">Sieć działa normalnie</span>
        <span className="network-status-time">Sprawdzono: dzisiaj 08:00</span>
      </div>

      {/* Quick actions */}
      <div className="dash-section">
        <h2>Szybkie akcje</h2>
        <div className="dash-actions">
          <a href="#/portal/invoices" className="dash-action-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Pobierz fakturę
          </a>
          <a href="#/portal/support" className="dash-action-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Zgłoś problem
          </a>
          <a href="#/portal/speedtest" className="dash-action-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            Test prędkości
          </a>
          <a href="#/portal/services" className="dash-action-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            Zmień pakiet
          </a>
        </div>
      </div>

      {/* Recent activity */}
      <div className="dash-section">
        <h2>Ostatnia aktywność</h2>
        <div className="dash-activity">
          <div className="activity-item">
            <div className="activity-dot" style={{ background: '#22C55E' }} />
            <div className="activity-info">
              <div className="activity-text">Faktura FV/2026/004 opłacona</div>
              <div className="activity-date">1 kwietnia 2026</div>
            </div>
            <div className="activity-amount" style={{ color: '#22C55E' }}>-40,00 zł</div>
          </div>
          <div className="activity-item">
            <div className="activity-dot" style={{ background: '#1E90FF' }} />
            <div className="activity-info">
              <div className="activity-text">Test prędkości: 148/47 Mb/s</div>
              <div className="activity-date">28 marca 2026</div>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-dot" style={{ background: '#8B5CF6' }} />
            <div className="activity-info">
              <div className="activity-text">Zgłoszenie #1024 rozwiązane</div>
              <div className="activity-date">12 marca 2026</div>
            </div>
            <div className="activity-badge resolved">Rozwiązane</div>
          </div>
          <div className="activity-item">
            <div className="activity-dot" style={{ background: '#22C55E' }} />
            <div className="activity-info">
              <div className="activity-text">Faktura FV/2026/003 opłacona</div>
              <div className="activity-date">1 marca 2026</div>
            </div>
            <div className="activity-amount" style={{ color: '#22C55E' }}>-40,00 zł</div>
          </div>
        </div>
      </div>
    </div>
  )
}
