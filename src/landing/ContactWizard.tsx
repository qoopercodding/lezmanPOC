import { useState } from 'react'
import type { FormEvent } from 'react'

interface FormData {
  name: string
  phone: string
  email: string
  street: string
  houseNumber: string
  city: string
  package: string
  iptv: boolean
  contactTime: string
  comment: string
}

const initialData: FormData = {
  name: '', phone: '', email: '',
  street: '', houseNumber: '', city: 'Leżajsk',
  package: '', iptv: false, contactTime: 'morning', comment: '',
}

export default function ContactWizard() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<FormData>(initialData)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const update = (field: keyof FormData, value: string | boolean) => {
    setData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validateStep1 = () => {
    const e: Record<string, string> = {}
    if (!data.name.trim()) e.name = 'Podaj imię i nazwisko'
    if (!data.phone.trim()) e.phone = 'Podaj numer telefonu'
    else if (!/^[\d\s\+\-]{9,15}$/.test(data.phone.replace(/\s/g, ''))) e.phone = 'Nieprawidłowy format numeru'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateStep2 = () => {
    const e: Record<string, string> = {}
    if (!data.street.trim()) e.street = 'Podaj ulicę'
    if (!data.houseNumber.trim()) e.houseNumber = 'Podaj numer domu'
    if (!data.city.trim()) e.city = 'Podaj miejscowość'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const nextStep = () => {
    if (step === 1 && !validateStep1()) return
    if (step === 2 && !validateStep2()) return
    setStep(s => s + 1)
  }

  const prevStep = () => setStep(s => s - 1)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="wizard-success">
        <div className="wizard-success-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3>Dziękujemy!</h3>
        <p>Skontaktujemy się z Tobą do końca dnia roboczego.</p>
        <p className="wizard-success-sub">Na podany numer wyślemy SMS z potwierdzeniem.</p>
      </div>
    )
  }

  return (
    <form className="contact-wizard" onSubmit={handleSubmit}>
      {/* Progress bar */}
      <div className="wizard-progress">
        <div className="wizard-progress-bar" style={{ width: `${(step / 3) * 100}%` }} />
      </div>
      <div className="wizard-steps-label">
        Krok {step} z 3 — {step === 1 ? 'Twoje dane' : step === 2 ? 'Twój adres' : 'Szczegóły'}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="wizard-step">
          <div className="form-field">
            <label>Imię i nazwisko *</label>
            <input type="text" placeholder="Jan Kowalski" value={data.name} onChange={e => update('name', e.target.value)} autoFocus />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>
          <div className="form-field">
            <label>Numer telefonu *</label>
            <input type="tel" placeholder="+48 601 234 567" value={data.phone} onChange={e => update('phone', e.target.value)} />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>
          <div className="form-field">
            <label>Adres email (opcjonalnie)</label>
            <input type="email" placeholder="jan@example.com" value={data.email} onChange={e => update('email', e.target.value)} />
          </div>
          <div className="wizard-buttons">
            <div />
            <button type="button" className="btn btn-primary" onClick={nextStep}>Dalej →</button>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="wizard-step">
          <div className="form-field">
            <label>Ulica *</label>
            <input type="text" placeholder="ul. Mickiewicza" value={data.street} onChange={e => update('street', e.target.value)} autoFocus />
            {errors.street && <span className="field-error">{errors.street}</span>}
          </div>
          <div className="form-field">
            <label>Numer domu / mieszkania *</label>
            <input type="text" placeholder="12/3" value={data.houseNumber} onChange={e => update('houseNumber', e.target.value)} />
            {errors.houseNumber && <span className="field-error">{errors.houseNumber}</span>}
          </div>
          <div className="form-field">
            <label>Miejscowość *</label>
            <input type="text" value={data.city} onChange={e => update('city', e.target.value)} />
            {errors.city && <span className="field-error">{errors.city}</span>}
          </div>
          <p className="wizard-info">Sprawdzamy czy mamy zasięg w Twoim rejonie.</p>
          <div className="wizard-buttons">
            <button type="button" className="btn btn-outline" onClick={prevStep}>← Wstecz</button>
            <button type="button" className="btn btn-primary" onClick={nextStep}>Dalej →</button>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="wizard-step">
          <div className="form-field">
            <label>Który pakiet Cię interesuje?</label>
            <select value={data.package} onChange={e => update('package', e.target.value)}>
              <option value="">Nie wiem, doradzcie</option>
              <option value="radio">Internet Radiowy 20/4 — 40 zł/mies</option>
              <option value="fiber150">Światłowód 150/50 — 40 zł/mies</option>
              <option value="fiber250">Światłowód 250/50 — 60 zł/mies</option>
            </select>
          </div>
          <label className="wizard-checkbox">
            <input type="checkbox" checked={data.iptv} onChange={e => update('iptv', e.target.checked)} />
            Interesuje mnie też telewizja IPTV
          </label>
          <div className="form-field">
            <label>Kiedy możemy zadzwonić?</label>
            <div className="wizard-radio-group">
              <label className="wizard-radio">
                <input type="radio" name="time" value="morning" checked={data.contactTime === 'morning'} onChange={e => update('contactTime', e.target.value)} />
                Rano (8-12)
              </label>
              <label className="wizard-radio">
                <input type="radio" name="time" value="noon" checked={data.contactTime === 'noon'} onChange={e => update('contactTime', e.target.value)} />
                Południe (12-16)
              </label>
              <label className="wizard-radio">
                <input type="radio" name="time" value="evening" checked={data.contactTime === 'evening'} onChange={e => update('contactTime', e.target.value)} />
                Wieczór (16-20)
              </label>
            </div>
          </div>
          <div className="form-field">
            <label>Dodatkowe informacje (opcjonalnie)</label>
            <textarea placeholder="Np. pytania, uwagi..." value={data.comment} onChange={e => update('comment', e.target.value)} rows={3} />
          </div>
          <div className="wizard-buttons">
            <button type="button" className="btn btn-outline" onClick={prevStep}>← Wstecz</button>
            <button type="submit" className="btn btn-primary">Wyślij zapytanie ✓</button>
          </div>
        </div>
      )}
    </form>
  )
}
