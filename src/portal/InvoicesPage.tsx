import { useState } from 'react'
import { useToast } from '../ToastContext'
import './portal.css'

interface Invoice {
  id: string
  number: string
  date: string
  year: number
  amount: string
  status: 'paid' | 'unpaid' | 'overdue'
}

const mockInvoices: Invoice[] = [
  { id: '1', number: 'FV/2026/004', date: '1 kwietnia 2026', year: 2026, amount: '40,00 zł', status: 'paid' },
  { id: '2', number: 'FV/2026/003', date: '1 marca 2026', year: 2026, amount: '40,00 zł', status: 'paid' },
  { id: '3', number: 'FV/2026/002', date: '1 lutego 2026', year: 2026, amount: '40,00 zł', status: 'paid' },
  { id: '4', number: 'FV/2026/001', date: '1 stycznia 2026', year: 2026, amount: '40,00 zł', status: 'paid' },
  { id: '5', number: 'FV/2025/012', date: '1 grudnia 2025', year: 2025, amount: '40,00 zł', status: 'paid' },
  { id: '6', number: 'FV/2025/011', date: '1 listopada 2025', year: 2025, amount: '40,00 zł', status: 'paid' },
]

const statusLabels: Record<string, { label: string; className: string }> = {
  paid: { label: '✅ Opłacona', className: 'status-paid' },
  unpaid: { label: '⏳ Nieopłacona', className: 'status-unpaid' },
  overdue: { label: '❌ Zaległa', className: 'status-overdue' },
}

export default function InvoicesPage() {
  const [showPayModal, setShowPayModal] = useState(false)
  const [yearFilter, setYearFilter] = useState<'all' | '2026' | '2025'>('all')
  const { showToast } = useToast()

  const filtered = yearFilter === 'all' ? mockInvoices : mockInvoices.filter(i => i.year === Number(yearFilter))

  const handlePdf = (num: string) => {
    showToast(`Faktura ${num} — funkcja niedostępna w wersji demo`, 'info')
  }

  return (
    <div className="invoices-page">
      <h1 className="page-title">Faktury i płatności</h1>

      {/* Summary */}
      <div className="invoices-summary">
        <div className="inv-summary-card good">
          <div className="inv-summary-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div>
            <div className="inv-summary-label">Do zapłaty</div>
            <div className="inv-summary-value">0,00 zł</div>
          </div>
        </div>
        <div className="inv-summary-card info">
          <div className="inv-summary-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div>
            <div className="inv-summary-label">Następna faktura</div>
            <div className="inv-summary-value">1 maja 2026 — 40,00 zł</div>
          </div>
        </div>
      </div>

      {/* Info banner */}
      <div className="inv-info-banner">
        Twoje konto jest uregulowane. Dziękujemy za terminowe płatności!
      </div>

      {/* Year filter */}
      <div className="inv-year-filter">
        <label className={`inv-year-btn${yearFilter === 'all' ? ' active' : ''}`}>
          <input type="radio" name="year" value="all" checked={yearFilter === 'all'} onChange={() => setYearFilter('all')} />
          Wszystkie
        </label>
        <label className={`inv-year-btn${yearFilter === '2026' ? ' active' : ''}`}>
          <input type="radio" name="year" value="2026" checked={yearFilter === '2026'} onChange={() => setYearFilter('2026')} />
          2026
        </label>
        <label className={`inv-year-btn${yearFilter === '2025' ? ' active' : ''}`}>
          <input type="radio" name="year" value="2025" checked={yearFilter === '2025'} onChange={() => setYearFilter('2025')} />
          2025
        </label>
      </div>

      {/* Invoices table */}
      <div className="invoices-table-wrap">
        <table className="invoices-table">
          <thead>
            <tr>
              <th>Numer faktury</th>
              <th>Data</th>
              <th>Kwota</th>
              <th>Status</th>
              <th>Akcje</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inv) => {
              const st = statusLabels[inv.status]
              return (
                <tr key={inv.id}>
                  <td className="inv-number">{inv.number}</td>
                  <td>{inv.date}</td>
                  <td className="inv-amount">{inv.amount}</td>
                  <td><span className={`inv-status ${st.className}`}>{st.label}</span></td>
                  <td className="inv-actions">
                    <button className="inv-action-btn" title="Pobierz PDF" onClick={() => handlePdf(inv.number)}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                      PDF
                    </button>
                    {inv.status === 'unpaid' && (
                      <button className="inv-action-btn pay" onClick={() => setShowPayModal(true)}>
                        Zapłać
                      </button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Pay modal (mock) */}
      {showPayModal && (
        <div className="modal-overlay" onClick={() => setShowPayModal(false)}>
          <div className="modal-card small" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Zapłać online</h2>
              <button className="modal-close" onClick={() => setShowPayModal(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem 0' }}>
              Integracja z płatnościami online będzie dostępna wkrótce.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
