import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', icon: '🏠', label: 'Home', exact: true },
]

const topicItems = [
  { to: '/essential-tools', icon: '🛠️', label: 'Essential Tools', num: '01' },
  { to: '/boot-process', icon: '🔄', label: 'Boot Process', num: '02' },
  { to: '/performance', icon: '📊', label: 'Performance Analysis', num: '03' },
  { to: '/networking', icon: '🌐', label: 'Networking', num: '04' },
  { to: '/storage', icon: '💾', label: 'Storage', num: '05' },
  { to: '/security', icon: '🔒', label: 'Security', num: '06' },
  { to: '/services', icon: '⚙️', label: 'Service Management', num: '07' },
  { to: '/processes', icon: '🔬', label: 'Process Troubleshooting', num: '08' },
  { to: '/methodology', icon: '🎯', label: 'Methodology', num: '09' },
  { to: '/practice', icon: '🧪', label: 'Practice Plan', num: '10' },
]

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <NavLink to="/" className="logo-badge" onClick={onClose}>
          <div className="logo-icon">RH</div>
          <div className="logo-text">
            <span className="title">EX342</span>
            <span className="subtitle">Study Guide</span>
          </div>
        </NavLink>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Overview</div>
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.exact}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}

        <div className="nav-section-label" style={{ marginTop: '8px' }}>Topics</div>
        {topicItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
            <span className="nav-number">{item.num}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="exam-badge">
          <div className="exam-code">EX342</div>
          <div className="exam-label">RHCSA Diagnostics</div>
        </div>
      </div>
    </aside>
  )
}
