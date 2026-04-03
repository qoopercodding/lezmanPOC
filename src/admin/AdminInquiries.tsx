import { useState } from 'react'
import './admin.css'

interface Inquiry {
  id: number
  date: string
  name: string
  phone: string
  email: string
  address: string
  package: string
  comment: string
  preferredTime: string
  status: 'new' | 'in-progress' | 'done'
  note: string
}

const mockInquiries: Inquiry[] = [
  { id: 1, date: '4 kwi 2026, 14:32', name: 'Anna Nowak', phone: '601 111 222', email: 'anna@example.com', address: 'ul. Kościuszki 8, Leżajsk', package: 'Światłowód 150/50', comment: 'Chcę przejść z Orange', preferredTime: 'Rano (8-12)', status: 'new', note: '' },
  { id: 2, date: '4 kwi 2026, 11:15', name: 'Piotr Wiśniewski', phone: '602 333 444', email: '', address: 'ul. Ogrodowa 22, Leżajsk', package: 'Internet Radiowy', comment: 'Czy macie zasięg na Ogrodowej?', preferredTime: 'Południe (12-16)', status: 'new', note: '' },
  { id: 3, date: '3 kwi 2026, 09:45', name: 'Maria Kowalczyk', phone: '603 555 666', email: 'maria.k@gmail.com', address: 'ul. Słoneczna 5/12, Leżajsk', package: 'Światłowód 250/50', comment: '', preferredTime: 'Wieczór (16-20)', status: 'new', note: '' },
  { id: 4, date: '2 kwi 2026, 16:20', name: 'Tomasz Zieliński', phone: '604 777 888', email: 'tziel@wp.pl', address: 'ul. Mickiewicza 34, Leżajsk', package: 'Światłowód 150/50', comment: 'Pytanie o cenę dla firmy', preferredTime: 'Rano (8-12)', status: 'done', note: 'Oddzwoniono. Klient zdecydował się na pakiet firmowy.' },
  { id: 5, date: '1 kwi 2026, 10:00', name: 'Ewa Mazurek', phone: '605 999 000', email: '', address: 'ul. Polna 7, Nowa Sarzyna', package: 'Internet Radiowy', comment: 'Czy Nowa Sarzyna jest w zasięgu?', preferredTime: 'Południe (12-16)', status: 'done', note: 'Poza zasięgiem. Poinformowano klienta.' },
]

const statusLabels: Record<string, { label: string; className: string }> = {
  'new': { label: '🔴 Nowe', className: 'new' },
  'in-progress': { label: '🟡 W trakcie', className: 'progress' },
  'done': { label: '✅ Załatwione', className: 'done' },
}

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState(mockInquiries)
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [filter, setFilter] = useState<'all' | 'new' | 'done'>('all')

  const filtered = filter === 'all' ? inquiries : inquiries.filter(i => {
    if (filter === 'new') return i.status === 'new' || i.status === 'in-progress'
    return i.status === 'done'
  })

  const markDone = (id: number) => {
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status: 'done' as const } : i))
  }

  return (
    <div className="admin-inquiries">
      <div className="page-header-row">
        <h1 className="page-title">Zapytania kontaktowe</h1>
        <div className="admin-filter-btns">
          <button className={`filter-btn${filter === 'all' ? ' active' : ''}`} onClick={() => setFilter('all')}>Wszystkie ({inquiries.length})</button>
          <button className={`filter-btn${filter === 'new' ? ' active' : ''}`} onClick={() => setFilter('new')}>Nieobsłużone ({inquiries.filter(i => i.status !== 'done').length})</button>
          <button className={`filter-btn${filter === 'done' ? ' active' : ''}`} onClick={() => setFilter('done')}>Załatwione</button>
        </div>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table clickable">
          <thead>
            <tr>
              <th>Data</th>
              <th>Imię</th>
              <th>Telefon</th>
              <th>Adres</th>
              <th>Pakiet</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inq) => {
              const st = statusLabels[inq.status]
              const isExpanded = expandedId === inq.id
              return (
                <>
                  <tr key={inq.id} onClick={() => setExpandedId(isExpanded ? null : inq.id)} className={isExpanded ? 'expanded' : ''}>
                    <td>{inq.date}</td>
                    <td className="bold">{inq.name}</td>
                    <td>{inq.phone}</td>
                    <td>{inq.address}</td>
                    <td>{inq.package}</td>
                    <td><span className={`admin-badge-status ${st.className}`}>{st.label}</span></td>
                  </tr>
                  {isExpanded && (
                    <tr key={`${inq.id}-detail`} className="detail-row">
                      <td colSpan={6}>
                        <div className="inquiry-detail">
                          <div className="inquiry-detail-grid">
                            <div><strong>Email:</strong> {inq.email || '—'}</div>
                            <div><strong>Preferowana pora:</strong> {inq.preferredTime}</div>
                            <div><strong>Komentarz:</strong> {inq.comment || '—'}</div>
                          </div>
                          {inq.note && (
                            <div className="inquiry-note">
                              <strong>Notatka:</strong> {inq.note}
                            </div>
                          )}
                          {inq.status !== 'done' && (
                            <div className="inquiry-actions">
                              <button className="btn btn-primary btn-sm" onClick={(e) => { e.stopPropagation(); markDone(inq.id) }}>
                                ✅ Oddzwoniono
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
