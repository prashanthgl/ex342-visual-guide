import { useState, useEffect } from 'react'

const TOPICS = [
  { id: 'essential-tools', label: 'Essential Tools' },
  { id: 'boot-process', label: 'Boot Process' },
  { id: 'performance', label: 'Performance' },
  { id: 'networking', label: 'Networking' },
  { id: 'storage', label: 'Storage' },
  { id: 'security', label: 'Security' },
  { id: 'services', label: 'Services' },
  { id: 'processes', label: 'Processes' },
  { id: 'methodology', label: 'Methodology' },
  { id: 'practice', label: 'Practice' },
]

export default function ProgressTracker() {
  const [done, setDone] = useState(() => {
    try {
      const saved = localStorage.getItem('ex342-progress')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('ex342-progress', JSON.stringify(done))
  }, [done])

  const toggle = (id) => {
    setDone(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const pct = Math.round((done.length / TOPICS.length) * 100)

  return (
    <div className="progress-container">
      <div className="progress-header">
        <div>
          <div className="progress-title">Your Study Progress</div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
            Click a topic to mark it as studied
          </div>
        </div>
        <div className="progress-pct">{pct}%</div>
      </div>
      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress-topics">
        {TOPICS.map(t => (
          <button
            key={t.id}
            className={`progress-topic ${done.includes(t.id) ? 'done' : ''}`}
            onClick={() => toggle(t.id)}
          >
            <span className="check">{done.includes(t.id) ? '✓' : '○'}</span>
            {t.label}
          </button>
        ))}
      </div>
    </div>
  )
}
