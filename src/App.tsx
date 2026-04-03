import { useState, useEffect, useRef } from 'react'
import type { FormEvent } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './App.css'

// Intersection Observer hook for fade-in animations
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

// ===== NAVBAR =====
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <div className="nav-logo">LEZMAN<span className="dot">.</span></div>
        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          <li><a href="#packages" onClick={closeMenu}>Oferta</a></li>
          <li><a href="#coverage" onClick={closeMenu}>Zasięg</a></li>
          <li><a href="#why-us" onClick={closeMenu}>O nas</a></li>
          <li><a href="#contact" onClick={closeMenu}>Kontakt</a></li>
          <li><a href="#coverage" className="nav-cta" onClick={closeMenu}>Sprawdź zasięg</a></li>
        </ul>
        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}

// ===== HERO =====
function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="fiber-lines" />
      </div>
      <div className="container">
        <div className="hero-content">
          <h1>Szybki <span>Internet</span> dla Leżajska</h1>
          <p className="hero-sub">
            Światłowód i internet radiowy. Działamy od 1994 roku.
          </p>
          <div className="hero-buttons">
            <a href="#packages" className="btn btn-primary">Zobacz pakiety</a>
            <a href="tel:+4817XXXXXXX" className="btn btn-outline">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Zadzwoń do nas
            </a>
          </div>
        </div>
        <div className="stats-bar">
          <div className="stat-item">
            <div className="stat-value">Od 1994 roku</div>
            <div className="stat-label">Na rynku</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">250 Mb/s</div>
            <div className="stat-label">Światłowód</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">240 kanałów</div>
            <div className="stat-label">IPTV</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">Leżajsk</div>
            <div className="stat-label">I okolice</div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ===== PACKAGES =====
function Packages() {
  const ref = useFadeIn()
  return (
    <section className="packages" id="packages">
      <div className="container">
        <h2 className="section-title">Wybierz swój <span>pakiet</span></h2>
        <div className="packages-grid" ref={ref}>
          {/* Radio */}
          <div className="package-card fade-in" style={{ transitionDelay: '0s' }}>
            <div className="package-badge">Wszędzie tam gdzie sięga zasięg</div>
            <svg className="package-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 28a16 16 0 0 1 24 0" strokeLinecap="round"/>
              <path d="M6 22a24 24 0 0 1 36 0" strokeLinecap="round"/>
              <circle cx="24" cy="34" r="3" fill="currentColor" stroke="none"/>
            </svg>
            <div className="package-name">Internet Radiowy</div>
            <div className="package-speed">20/4 Mb/s</div>
            <div className="package-tech">Technologia 5 GHz</div>
            <div className="package-price">40 zł<span>/mies</span></div>
            <a href="#contact" className="btn btn-outline">Zamów</a>
          </div>

          {/* Fiber START */}
          <div className="package-card featured fade-in" style={{ transitionDelay: '0.15s' }}>
            <div className="package-badge">Najczęściej wybierany</div>
            <svg className="package-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M24 4v40" strokeLinecap="round"/>
              <path d="M18 8c0 8 12 8 12 16s-12 8-12 16" strokeLinecap="round"/>
            </svg>
            <div className="package-name">Światłowód START</div>
            <div className="package-speed">150/50 Mb/s</div>
            <div className="package-tech">Światłowód</div>
            <div className="package-price">40 zł<span>/mies</span></div>
            <a href="#contact" className="btn btn-primary">Zamów</a>
          </div>

          {/* Fiber MAX */}
          <div className="package-card fade-in" style={{ transitionDelay: '0.3s' }}>
            <div className="package-badge">Dla wymagających</div>
            <svg className="package-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M24 4v40" strokeLinecap="round"/>
              <path d="M18 8c0 8 12 8 12 16s-12 8-12 16" strokeLinecap="round"/>
              <path d="M14 12c0 6 20 6 20 12s-20 6-20 12" strokeLinecap="round" opacity="0.5"/>
            </svg>
            <div className="package-name">Światłowód MAX</div>
            <div className="package-speed">250/50 Mb/s</div>
            <div className="package-tech">Światłowód</div>
            <div className="package-price">60 zł<span>/mies</span></div>
            <a href="#contact" className="btn btn-outline">Zamów</a>
          </div>
        </div>
        <p className="packages-note">Instalacja gratis przy umowie 24 msc</p>
        <div className="iptv-teaser">
          Dodaj telewizję <strong>IPTV od 30 zł/mies</strong> → 240 kanałów HD
        </div>
      </div>
    </section>
  )
}

// ===== COVERAGE MAP =====
function CoverageMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    const loadMap = () => {
      const map = L.map(mapRef.current!, {
        center: [50.2635, 22.4222],
        zoom: 13,
        scrollWheelZoom: false,
      })
      mapInstanceRef.current = map

      L.tileLayer('https://cartodb-basemaps-{s}.global.ssl.fastly.net/dark_all/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
      }).addTo(map)

      // Coverage circle
      L.circle([50.2635, 22.4222], {
        radius: 2000,
        color: '#1E90FF',
        fillColor: '#1E90FF',
        fillOpacity: 0.1,
        weight: 2,
        opacity: 0.6,
      }).addTo(map)

      // Inner pulse
      L.circle([50.2635, 22.4222], {
        radius: 1000,
        color: '#1E90FF',
        fillColor: '#1E90FF',
        fillOpacity: 0.05,
        weight: 1,
        opacity: 0.3,
      }).addTo(map)

      // Marker
      const icon = L.divIcon({
        html: `<div style="width:14px;height:14px;background:#1E90FF;border-radius:50%;border:3px solid #0A1628;box-shadow:0 0 12px #1E90FF"></div>`,
        className: '',
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      })

      L.marker([50.2635, 22.4222], { icon })
        .addTo(map)
        .bindPopup('<strong>LEZMAN</strong><br>Operator Internetowy')
    }

    loadMap()
  }, [])

  const ref = useFadeIn()

  return (
    <section className="coverage" id="coverage">
      <div className="container" ref={ref}>
        <h2 className="section-title fade-in visible">Zasięg sieci w <span>Leżajsku</span></h2>
        <div className="map-container" ref={mapRef} />
        <p className="map-note">
          Nie wiesz czy masz zasięg? Zadzwoń:{' '}
          <a href="tel:+4817XXXXXXX">+48 17 XXX XX XX</a>
        </p>
      </div>
    </section>
  )
}

// ===== WHY US =====
function WhyUs() {
  const ref = useFadeIn()
  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      title: '30 lat doświadczenia',
      desc: 'Działamy od 1994 roku. Znamy Leżajsk i potrzeby lokalnej społeczności.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      title: 'Lokalny serwis',
      desc: 'Nasz serwis jest na miejscu — szybko reagujemy na każde zgłoszenie.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/>
        </svg>
      ),
      title: 'Bez limitów danych',
      desc: 'Korzystaj bez ograniczeń. Bez ukrytych limitów prędkości i transferu.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
        </svg>
      ),
      title: 'Szybka instalacja',
      desc: 'Podłączamy w kilka dni. Profesjonalny montaż w cenie pakietu.',
    },
  ]

  return (
    <section className="why-us" id="why-us">
      <div className="container">
        <h2 className="section-title">Dlaczego <span>LEZMAN</span>?</h2>
        <div className="features-grid" ref={ref}>
          {features.map((f, i) => (
            <div className="feature-card fade-in" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ===== IPTV =====
function IPTV() {
  const ref = useFadeIn()
  const packages = [
    { name: 'Luz HD', channels: '119 kanałów', price: '30 zł' },
    { name: 'Komfort+ HD', channels: '172 kanały', price: '60 zł' },
    { name: 'Prestiż HD', channels: '204 kanały', price: '80 zł' },
    { name: 'Max HD', channels: '240 kanałów', price: '110 zł' },
  ]

  return (
    <section className="iptv" id="iptv">
      <div className="container" ref={ref}>
        <div className="iptv-layout fade-in">
          <div className="iptv-text">
            <h2>Telewizja <span style={{ color: 'var(--accent)' }}>IPTV</span></h2>
            <p>
              Ponad 240 kanałów telewizyjnych w jakości HD. Oglądaj ulubione programy,
              sport na żywo i filmy w najlepszej jakości. Telewizja internetowa bez
              anteny satelitarnej — wystarczy łącze LEZMAN.
            </p>
            <a href="#contact" className="btn btn-primary">Zapytaj o telewizję</a>
          </div>
          <div className="iptv-packages">
            {packages.map((pkg) => (
              <div className="iptv-package" key={pkg.name}>
                <div>
                  <div className="iptv-package-name">{pkg.name}</div>
                  <div className="iptv-package-channels">{pkg.channels}</div>
                </div>
                <div className="iptv-package-price">{pkg.price}</div>
              </div>
            ))}
            <div className="iptv-addons">
              Dostępne również: Canal+ Prestige (+60 zł), HBO (+30 zł)
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ===== CONTACT =====
function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const ref = useFadeIn()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="contact" id="contact">
      <div className="container" ref={ref}>
        <h2 className="section-title">Skontaktuj się <span>z nami</span></h2>
        <div className="contact-grid fade-in">
          <div className="contact-info">
            <h3>Dane kontaktowe</h3>
            <div className="contact-item">
              <div className="contact-item-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <div className="contact-item-label">Telefon</div>
                <div className="contact-item-value phone">+48 17 XXX XX XX</div>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <div className="contact-item-label">Email</div>
                <div className="contact-item-value">kontakt@lezajski.net</div>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <div className="contact-item-label">Adres</div>
                <div className="contact-item-value">Leżajsk</div>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div>
                <div className="contact-item-label">Godziny</div>
                <div className="contact-item-value">Pn-Pt 8:00-16:00</div>
              </div>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="form-success">
                Dziękujemy! Odezwiemy się wkrótce.
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="name">Imię i nazwisko</label>
                  <input type="text" id="name" placeholder="Jan Kowalski" />
                </div>
                <div className="form-field">
                  <label htmlFor="phone">Telefon</label>
                  <input type="tel" id="phone" placeholder="+48 ..." />
                </div>
                <div className="form-field">
                  <label htmlFor="message">Wiadomość</label>
                  <textarea id="message" placeholder="W czym możemy pomóc?" />
                </div>
                <button type="submit" className="btn btn-primary">Wyślij zapytanie</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="nav-logo">LEZMAN<span className="dot">.</span></div>
            <p className="footer-tagline">Lokalny dostawca internetu od 1994 roku</p>
          </div>
          <ul className="footer-links">
            <li><a href="#packages">Oferta</a></li>
            <li><a href="#coverage">Zasięg</a></li>
            <li><a href="#contact">Kontakt</a></li>
            <li><a href="#rodo">RODO</a></li>
          </ul>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; 2026 Pro Video Studio Life Wacław Słychan. Wszystkie prawa zastrzeżone.
          </p>
          <p className="footer-operator">
            Operator Internetowy LEZMAN — Leżajsk
          </p>
        </div>
      </div>
    </footer>
  )
}

// ===== APP =====
function App() {
  // Intersection observer for all fade-in elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <Packages />
      <CoverageMap />
      <WhyUs />
      <IPTV />
      <Contact />
      <Footer />
    </>
  )
}

export default App
