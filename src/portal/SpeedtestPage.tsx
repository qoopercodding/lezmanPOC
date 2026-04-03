import { useState, useRef, useEffect } from 'react'
import './portal.css'

interface TestResult {
  download: number
  upload: number
  ping: number
  date: string
}

const mockHistory: TestResult[] = [
  { download: 148, upload: 47, ping: 3, date: '28 marca 2026, 20:15' },
  { download: 151, upload: 49, ping: 2, date: '15 marca 2026, 14:30' },
  { download: 145, upload: 46, ping: 4, date: '1 marca 2026, 09:00' },
  { download: 149, upload: 48, ping: 3, date: '15 lutego 2026, 21:45' },
  { download: 142, upload: 45, ping: 5, date: '1 lutego 2026, 11:20' },
]

export default function SpeedtestPage() {
  const [testing, setTesting] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'ping' | 'download' | 'upload' | 'done'>('idle')
  const [result, setResult] = useState<TestResult | null>(null)
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const declaredDown = 150
  const declaredUp = 50

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  const startTest = () => {
    setTesting(true)
    setResult(null)
    setProgress(0)

    // Ping phase
    setPhase('ping')
    setTimeout(() => {
      // Download phase
      setPhase('download')
      setProgress(0)
      let p = 0
      intervalRef.current = setInterval(() => {
        p += Math.random() * 8
        if (p >= 100) {
          p = 100
          if (intervalRef.current) clearInterval(intervalRef.current)
          setProgress(100)

          // Upload phase
          setTimeout(() => {
            setPhase('upload')
            setProgress(0)
            let u = 0
            intervalRef.current = setInterval(() => {
              u += Math.random() * 12
              if (u >= 100) {
                u = 100
                if (intervalRef.current) clearInterval(intervalRef.current)
                setProgress(100)

                // Done
                setTimeout(() => {
                  const newResult: TestResult = {
                    download: 146 + Math.floor(Math.random() * 8),
                    upload: 45 + Math.floor(Math.random() * 6),
                    ping: 2 + Math.floor(Math.random() * 3),
                    date: 'Właśnie teraz',
                  }
                  setResult(newResult)
                  setPhase('done')
                  setTesting(false)
                }, 500)
              }
              setProgress(u)
            }, 50)
          }, 300)
        }
        setProgress(p)
      }, 50)
    }, 800)
  }

  const getPercentOfDeclared = (val: number, declared: number) => {
    const pct = Math.round((val / declared) * 100)
    return pct
  }

  return (
    <div className="speedtest-page">
      <h1 className="page-title">Test prędkości</h1>

      {/* Test area */}
      <div className="speedtest-area">
        <div className="speedtest-circle-wrap">
          <div className={`speedtest-circle${testing ? ' testing' : ''}${phase === 'done' ? ' done' : ''}`}>
            {phase === 'idle' && (
              <button className="speedtest-start" onClick={startTest}>
                <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                START
              </button>
            )}
            {phase === 'ping' && (
              <div className="speedtest-phase">
                <div className="speedtest-phase-label">Ping</div>
                <div className="speedtest-phase-value pulse">...</div>
              </div>
            )}
            {phase === 'download' && (
              <div className="speedtest-phase">
                <div className="speedtest-phase-label">Pobieranie</div>
                <div className="speedtest-phase-value">{Math.round(progress * 1.48)} Mb/s</div>
                <div className="speedtest-progress-bar">
                  <div className="speedtest-progress-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}
            {phase === 'upload' && (
              <div className="speedtest-phase">
                <div className="speedtest-phase-label">Wysyłanie</div>
                <div className="speedtest-phase-value">{Math.round(progress * 0.47)} Mb/s</div>
                <div className="speedtest-progress-bar">
                  <div className="speedtest-progress-fill upload" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}
            {phase === 'done' && result && (
              <div className="speedtest-phase">
                <div className="speedtest-result-big">{result.download}</div>
                <div className="speedtest-phase-label">Mb/s pobieranie</div>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {phase === 'done' && result && (
          <div className="speedtest-results">
            <div className="speedtest-result-card">
              <div className="speedtest-res-label">⬇ Pobieranie</div>
              <div className="speedtest-res-value">{result.download} Mb/s</div>
              <div className="speedtest-res-pct">{getPercentOfDeclared(result.download, declaredDown)}% deklarowanej</div>
            </div>
            <div className="speedtest-result-card">
              <div className="speedtest-res-label">⬆ Wysyłanie</div>
              <div className="speedtest-res-value">{result.upload} Mb/s</div>
              <div className="speedtest-res-pct">{getPercentOfDeclared(result.upload, declaredUp)}% deklarowanej</div>
            </div>
            <div className="speedtest-result-card">
              <div className="speedtest-res-label">📡 Ping</div>
              <div className="speedtest-res-value">{result.ping} ms</div>
              <div className="speedtest-res-pct">Doskonały</div>
            </div>
          </div>
        )}

        {phase === 'done' && (
          <button className="btn btn-outline" onClick={() => { setPhase('idle'); setResult(null) }} style={{ marginTop: '1rem' }}>
            Testuj ponownie
          </button>
        )}
      </div>

      {/* History */}
      <div className="speedtest-history">
        <h2>Historia testów</h2>
        <div className="speedtest-history-list">
          {mockHistory.map((h, i) => (
            <div key={i} className="speedtest-history-item">
              <div className="sth-date">{h.date}</div>
              <div className="sth-values">
                <span className="sth-down">⬇ {h.download} Mb/s</span>
                <span className="sth-up">⬆ {h.upload} Mb/s</span>
                <span className="sth-ping">📡 {h.ping} ms</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
