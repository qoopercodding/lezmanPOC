import { useLocation } from 'react-router-dom'

const titles: Record<string, string> = {
  '/portal/services': 'Moje usługi',
  '/portal/invoices': 'Faktury i płatności',
  '/portal/support': 'Zgłoszenia',
  '/portal/profile': 'Mój profil',
  '/portal/speedtest': 'Test prędkości',
}

export default function Placeholder() {
  const { pathname } = useLocation()
  const title = titles[pathname] || 'Strona'

  return (
    <div className="placeholder-page">
      <div className="placeholder-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
        </svg>
      </div>
      <h1>{title}</h1>
      <p>Ta sekcja jest w budowie. Wkrótce dostępna!</p>
      <div className="placeholder-bar">
        <div className="placeholder-bar-fill" />
      </div>
    </div>
  )
}
