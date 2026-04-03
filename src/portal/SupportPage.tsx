import { useState } from 'react'
import type { FormEvent } from 'react'
import './portal.css'

interface Ticket {
  id: string
  category: string
  subject: string
  status: 'new' | 'in-progress' | 'waiting' | 'resolved'
  date: string
  lastUpdate: string
  messages: { from: string; text: string; date: string }[]
}

const mockTickets: Ticket[] = [
  {
    id: '#1024',
    category: 'Wolny internet',
    subject: 'Spadek prędkości wieczorami',
    status: 'resolved',
    date: '8 marca 2026',
    lastUpdate: '12 marca 2026',
    messages: [
      { from: 'Jan Kowalski', text: 'Od kilku dni wieczorami internet zwalnia do 30 Mb/s zamiast 150.', date: '8 marca 2026, 18:30' },
      { from: 'Serwis LEZMAN', text: 'Dziękujemy za zgłoszenie. Sprawdzamy stan łącza w Pana rejonie.', date: '9 marca 2026, 09:15' },
      { from: 'Serwis LEZMAN', text: 'Problem zidentyfikowany — uszkodzony splitter na klatce. Wymieniony. Proszę sprawdzić prędkość.', date: '12 marca 2026, 14:20' },
      { from: 'Jan Kowalski', text: 'Działa! 147 Mb/s. Dzięki za szybką naprawę.', date: '12 marca 2026, 19:45' },
    ],
  },
  {
    id: '#1019',
    category: 'Problem z routerem',
    subject: 'Router nie łapie sygnału WiFi 5GHz',
    status: 'resolved',
    date: '15 stycznia 2026',
    lastUpdate: '16 stycznia 2026',
    messages: [
      { from: 'Jan Kowalski', text: 'Mój laptop nie widzi sieci 5GHz, tylko 2.4GHz.', date: '15 stycznia 2026, 10:00' },
      { from: 'Serwis LEZMAN', text: 'Zmieniliśmy kanał WiFi 5GHz — teraz powinno działać. Proszę zrestartować router.', date: '16 stycznia 2026, 11:30' },
    ],
  },
]

const statusMap: Record<string, { label: string; className: string }> = {
  'new': { label: 'Nowe', className: 'ticket-new' },
  'in-progress': { label: 'W realizacji', className: 'ticket-progress' },
  'waiting': { label: 'Oczekuje', className: 'ticket-waiting' },
  'resolved': { label: 'Rozwiązane', className: 'ticket-resolved' },
}

export default function SupportPage() {
  const [showNew, setShowNew] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [expandedTicket, setExpandedTicket] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setShowNew(false)
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="support-page">
      <div className="page-header-row">
        <h1 className="page-title">Zgłoszenia</h1>
        <button className="btn btn-primary" onClick={() => setShowNew(true)}>
          + Nowe zgłoszenie
        </button>
      </div>

      {/* Tickets list */}
      <div className="tickets-list">
        {mockTickets.map((ticket) => {
          const st = statusMap[ticket.status]
          const isExpanded = expandedTicket === ticket.id
          return (
            <div key={ticket.id} className="ticket-card">
              <div className="ticket-header" onClick={() => setExpandedTicket(isExpanded ? null : ticket.id)}>
                <div className="ticket-left">
                  <span className="ticket-id">{ticket.id}</span>
                  <div>
                    <div className="ticket-subject">{ticket.subject}</div>
                    <div className="ticket-meta">{ticket.category} · {ticket.date}</div>
                  </div>
                </div>
                <div className="ticket-right">
                  <span className={`ticket-status ${st.className}`}>{st.label}</span>
                  <svg className={`ticket-chevron${isExpanded ? ' open' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </div>
              </div>

              {isExpanded && (
                <div className="ticket-messages">
                  {ticket.messages.map((msg, i) => (
                    <div key={i} className={`ticket-msg${msg.from.includes('LEZMAN') ? ' staff' : ' user'}`}>
                      <div className="ticket-msg-from">{msg.from}</div>
                      <div className="ticket-msg-text">{msg.text}</div>
                      <div className="ticket-msg-date">{msg.date}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* New ticket modal */}
      {showNew && (
        <div className="modal-overlay" onClick={() => !submitted && setShowNew(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Nowe zgłoszenie</h2>
              <button className="modal-close" onClick={() => setShowNew(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            {submitted ? (
              <div className="modal-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                <p>Zgłoszenie zostało wysłane. Odpowiemy najszybciej jak to możliwe.</p>
              </div>
            ) : (
              <form className="new-ticket-form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label>Kategoria</label>
                  <select defaultValue="">
                    <option value="" disabled>Wybierz kategorię...</option>
                    <option>Brak internetu</option>
                    <option>Wolny internet</option>
                    <option>Problem z routerem</option>
                    <option>IPTV</option>
                    <option>Inne</option>
                  </select>
                </div>
                <div className="form-field">
                  <label>Opis problemu</label>
                  <textarea placeholder="Opisz problem jak najdokładniej..." rows={4} required />
                </div>
                <div className="form-field">
                  <label>Priorytet</label>
                  <div className="radio-group">
                    <label className="radio-label">
                      <input type="radio" name="priority" value="normal" defaultChecked />
                      Normalny
                    </label>
                    <label className="radio-label">
                      <input type="radio" name="priority" value="urgent" />
                      Pilny
                    </label>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Wyślij zgłoszenie</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
