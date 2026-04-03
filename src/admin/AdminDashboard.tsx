import './admin.css'

export default function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <h1 className="page-title">Dashboard</h1>

      {/* Stats */}
      <div className="admin-stats">
        <div className="admin-stat-card">
          <div className="admin-stat-icon red">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </div>
          <div>
            <div className="admin-stat-value">3</div>
            <div className="admin-stat-label">Nowe zapytania</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon yellow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </div>
          <div>
            <div className="admin-stat-value">1</div>
            <div className="admin-stat-label">Otwarte zgłoszenia</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          </div>
          <div>
            <div className="admin-stat-value">247</div>
            <div className="admin-stat-label">Aktywne usługi</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <div>
            <div className="admin-stat-value">9 880 zł</div>
            <div className="admin-stat-label">Przychód / miesiąc</div>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="admin-section">
        <h2>Szybkie akcje</h2>
        <div className="admin-quick-actions">
          <a href="#/admin/content" className="admin-qa-btn">
            <span className="admin-qa-emoji">🏷️</span>
            Dodaj promocję
          </a>
          <a href="#/admin/content" className="admin-qa-btn">
            <span className="admin-qa-emoji">📢</span>
            Dodaj baner
          </a>
          <a href="#/admin/inquiries" className="admin-qa-btn highlight">
            <span className="admin-qa-emoji">📩</span>
            Nowe zapytania (3)
          </a>
          <a href="#/admin/clients" className="admin-qa-btn">
            <span className="admin-qa-emoji">👤</span>
            Nowy klient
          </a>
        </div>
      </div>

      {/* Recent inquiries */}
      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Ostatnie zapytania</h2>
          <a href="#/admin/inquiries" className="admin-see-all">Zobacz wszystkie →</a>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Imię</th>
                <th>Telefon</th>
                <th>Pakiet</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>4 kwi 2026</td>
                <td className="bold">Anna Nowak</td>
                <td>601 111 222</td>
                <td>Światłowód 150/50</td>
                <td><span className="admin-badge-status new">🔴 Nowe</span></td>
              </tr>
              <tr>
                <td>4 kwi 2026</td>
                <td className="bold">Piotr Wiśniewski</td>
                <td>602 333 444</td>
                <td>Internet Radiowy</td>
                <td><span className="admin-badge-status new">🔴 Nowe</span></td>
              </tr>
              <tr>
                <td>3 kwi 2026</td>
                <td className="bold">Maria Kowalczyk</td>
                <td>603 555 666</td>
                <td>Światłowód 250/50</td>
                <td><span className="admin-badge-status new">🔴 Nowe</span></td>
              </tr>
              <tr>
                <td>2 kwi 2026</td>
                <td className="bold">Tomasz Zieliński</td>
                <td>604 777 888</td>
                <td>Światłowód 150/50</td>
                <td><span className="admin-badge-status done">✅ Załatwione</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent tickets */}
      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Otwarte zgłoszenia</h2>
          <a href="#/admin/tickets" className="admin-see-all">Zobacz wszystkie →</a>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Klient</th>
                <th>Problem</th>
                <th>Priorytet</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="bold">#1025</td>
                <td>Marek Jabłoński</td>
                <td>Brak internetu od rana</td>
                <td><span style={{ color: '#EF4444' }}>Pilny</span></td>
                <td><span className="admin-badge-status progress">🟡 W realizacji</span></td>
              </tr>
              <tr>
                <td className="bold">#1024</td>
                <td>Jan Kowalski</td>
                <td>Spadek prędkości wieczorami</td>
                <td>Normalny</td>
                <td><span className="admin-badge-status done">✅ Rozwiązane</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
