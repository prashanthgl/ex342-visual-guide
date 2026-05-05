import { useState } from 'react'

export default function ScenarioCard({ title, difficulty = 'medium', problem, steps, commands }) {
  const [open, setOpen] = useState(false)

  const badgeClass = {
    easy: 'badge-easy',
    medium: 'badge-medium',
    hard: 'badge-hard',
  }[difficulty] || 'badge-medium'

  return (
    <div className="scenario-card">
      <div className="scenario-header" onClick={() => setOpen(o => !o)}>
        <div className="scenario-title">
          <span>🔧</span>
          <span>{title}</span>
          <span className={`scenario-badge ${badgeClass}`}>{difficulty}</span>
        </div>
        <span
          className="scenario-chevron"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}
        >
          ▼
        </span>
      </div>
      <div className={`scenario-body ${open ? 'open' : ''}`}>
        {problem && <p className="problem"><strong>Problem:</strong> {problem}</p>}
        {steps && steps.length > 0 && (
          <ol style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {steps.map((s, i) => (
              <li key={i} style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                {s}
              </li>
            ))}
          </ol>
        )}
        {commands && commands.length > 0 && (
          <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {commands.map((c, i) => (
              <div key={i} className="cmd-line" style={{ background: 'var(--bg-base)', borderRadius: '6px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="cmd-prompt">$</span>
                <span className="cmd-text">{c}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
