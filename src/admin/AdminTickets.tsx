import { useState } from 'react'
import './admin.css'

interface Ticket {
  id: string
  client: string
  problem: string
  priority: 'normal' | 'urgent'
  status: 'new' | 'in-progress' | 'resolved'
  date: string
  assignee: string
}

const mockTickets: Ticket[] = [
  { id: '#1025', client: 'Marek Jabłoński', problem: 'Brak internetu od rana', priority: 'urgent', status: 'in-progress', date: '4 kwi 2026', assignee: 'Krzysztof' },
  { id: '#1024', client: 'Jan Kowalski', problem: 'Spadek prędkości wieczorami', priority: 'normal', status: 'resolved', date: '8 mar 2026', assignee: 'Krzysztof' },
  { id: '#1023', client: 'Zofia Wójcik', problem: 'Router nie działa po burzy', priority: 'urgent', status: 'resolved', date: '1 mar 2026', assignee: 'Paweł' },
  { id: '#1022', client: 'Adam Mazur', problem: 'IPTV — brak kanałów Canal+', priority: 'normal', status: 'resolved', date: '20 lut 2026', assignee: 'Krzysztof' },
  { id: '#1021', client: 'Katarzyna Lis', problem: 'Wolny internet na WiFi 2.4GHz', priority: 'normal', status: 'resolved', date: '15 lut 2026', assignee: 'Paweł' },
]

const statusMap: Record<string, { label: string; className: string }> = {
  'new': { label: '🔴 Nowe', className: 'new' },
  'in-progress': { label: '🟡 W realizacji', className: 'progress' },
  'resolved': { label: '✅ Rozwiązane', className: 'done' },
}

export default function AdminTickets() {
  const [tickets, setTickets] = useState(mockTickets)

  const resolve = (id: string) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: 'resolved' as const } : t))
  }

  return (
    <div className="admin-tickets">
      <h1 className="page-title">Zgłoszenia klientów</h1>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Klient</th>
              <th>Problem</th>
              <th>Priorytet</th>
              <th>Przypisany</th>
              <th>Data</th>
              <th>Status</th>
              <th>Akcje</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => {
              const st = statusMap[t.status]
              return (
                <tr key={t.id}>
                  <td className="bold">{t.id}</td>
                  <td>{t.client}</td>
                  <td>{t.problem}</td>
                  <td>
                    {t.priority === 'urgent' 
                      ? <span style={{ color: '#EF4444', fontWeight: 600 }}>🔥 Pilny</span>
                      : <span style={{ color: 'var(--text-secondary)' }}>Normalny</span>
                    }
                  </td>
                  <td>{t.assignee}</td>
                  <td>{t.date}</td>
                  <td><span className={`admin-badge-status ${st.className}`}>{st.label}</span></td>
                  <td>
                    {t.status !== 'resolved' && (
                      <button className="btn btn-primary btn-sm" onClick={() => resolve(t.id)}>Rozwiąż</button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
