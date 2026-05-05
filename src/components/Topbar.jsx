import { useLocation } from 'react-router-dom'

const routeLabels = {
  '/': 'Home',
  '/essential-tools': 'Essential Tools',
  '/boot-process': 'Boot Process',
  '/performance': 'Performance Analysis',
  '/networking': 'Networking',
  '/storage': 'Storage',
  '/security': 'Security',
  '/services': 'Service Management',
  '/processes': 'Process Troubleshooting',
  '/methodology': 'Methodology',
  '/practice': 'Practice Plan',
}

export default function Topbar({ onMenuToggle }) {
  const { pathname } = useLocation()
  const label = routeLabels[pathname] || 'EX342'

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button className="mobile-menu-btn" onClick={onMenuToggle} aria-label="Toggle menu">
          ☰
        </button>
        <div className="topbar-breadcrumb">
          <span>EX342</span>
          {pathname !== '/' && (
            <>
              <span style={{ color: 'var(--border-bright)' }}>›</span>
              <span className="crumb-active">{label}</span>
            </>
          )}
        </div>
      </div>
      <div className="topbar-actions">
        <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          v1.0
        </span>
        <a
          href="https://www.redhat.com/en/services/training/ex342-red-hat-certified-specialist-linux-diagnostics-and-troubleshooting-exam"
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: '12px',
            color: 'var(--accent-blue)',
            textDecoration: 'none',
            background: 'rgba(74,158,255,0.08)',
            padding: '4px 10px',
            borderRadius: '20px',
            border: '1px solid rgba(74,158,255,0.2)'
          }}
        >
          Official Exam ↗
        </a>
      </div>
    </header>
  )
}
