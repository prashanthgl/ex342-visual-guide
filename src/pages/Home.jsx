import { Link } from 'react-router-dom'
import ProgressTracker from '../components/ProgressTracker'

const sections = [
  {
    to: '/essential-tools',
    num: '01',
    icon: '🛠️',
    title: 'Essential Tools',
    desc: 'Master system inspection, log analysis, and debugging tools including strace, ltrace, and package utilities.',
    tags: ['top', 'journalctl', 'strace'],
    accent: '#CC0000',
    iconBg: 'rgba(204,0,0,0.1)',
  },
  {
    to: '/boot-process',
    num: '02',
    icon: '🔄',
    title: 'Boot Process Troubleshooting',
    desc: 'Understand BIOS/UEFI → GRUB2 → Kernel → initramfs → systemd and fix common boot failures.',
    tags: ['grub2', 'rd.break', 'systemd'],
    accent: '#FF8C42',
    iconBg: 'rgba(255,140,66,0.1)',
  },
  {
    to: '/performance',
    num: '03',
    icon: '📊',
    title: 'Performance Analysis',
    desc: 'CPU, memory, and disk I/O analysis. Identify bottlenecks with sar, perf, and tuned-adm.',
    tags: ['sar', 'vmstat', 'iostat'],
    accent: '#4A9EFF',
    iconBg: 'rgba(74,158,255,0.1)',
  },
  {
    to: '/networking',
    num: '04',
    icon: '🌐',
    title: 'Networking Troubleshooting',
    desc: 'Diagnose connectivity, DNS, and firewall issues using ip, ss, dig, nmcli, and firewall-cmd.',
    tags: ['ip', 'nmcli', 'firewall-cmd'],
    accent: '#3DD68C',
    iconBg: 'rgba(61,214,140,0.1)',
  },
  {
    to: '/storage',
    num: '05',
    icon: '💾',
    title: 'Storage Troubleshooting',
    desc: 'Fix disk mounting failures, repair filesystems, and manage LVM volumes.',
    tags: ['lsblk', 'fsck', 'lvextend'],
    accent: '#B57BFF',
    iconBg: 'rgba(181,123,255,0.1)',
  },
  {
    to: '/security',
    num: '06',
    icon: '🔒',
    title: 'Security Troubleshooting',
    desc: 'Debug SELinux denials, fix permission errors, and resolve PAM authentication failures.',
    tags: ['SELinux', 'audit2why', 'ACL'],
    accent: '#FFD166',
    iconBg: 'rgba(255,209,102,0.1)',
  },
  {
    to: '/services',
    num: '07',
    icon: '⚙️',
    title: 'Service Management',
    desc: 'Manage systemd units, diagnose service failures, and analyze logs with journalctl.',
    tags: ['systemctl', 'journalctl', 'unit'],
    accent: '#00D4FF',
    iconBg: 'rgba(0,212,255,0.1)',
  },
  {
    to: '/processes',
    num: '08',
    icon: '🔬',
    title: 'Process Troubleshooting',
    desc: 'Inspect, control and debug processes. Handle zombie processes and hangs with strace.',
    tags: ['ps', 'strace', 'kill'],
    accent: '#FF4444',
    iconBg: 'rgba(255,68,68,0.1)',
  },
  {
    to: '/methodology',
    num: '09',
    icon: '🎯',
    title: 'Troubleshooting Methodology',
    desc: 'The critical systematic approach: identify → log → narrow → reproduce → fix → verify.',
    tags: ['critical', 'methodology'],
    accent: '#CC0000',
    iconBg: 'rgba(204,0,0,0.1)',
  },
  {
    to: '/practice',
    num: '10',
    icon: '🧪',
    title: 'Hands-On Practice Plan',
    desc: 'Daily lab scenarios: intentionally break and repair real systems to build exam confidence.',
    tags: ['labs', 'scenarios'],
    accent: '#3DD68C',
    iconBg: 'rgba(61,214,140,0.1)',
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <div className="hero">
        <div className="hero-eyebrow">
          <span>🎓</span> Red Hat Certified Specialist
        </div>
        <h1>
          Crack the <span className="highlight">EX342</span> Exam<br />
          with Confidence
        </h1>
        <p className="hero-desc">
          Your complete, interactive study guide for the Red Hat Certified Specialist
          in Linux Diagnostics and Troubleshooting exam. Structured, hands-on, and
          built to help you actually pass.
        </p>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-value">10</span>
            <span className="stat-label">Topic Sections</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">100+</span>
            <span className="stat-label">Commands</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">30+</span>
            <span className="stat-label">Scenarios</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">3h</span>
            <span className="stat-label">Exam Duration</span>
          </div>
        </div>
        <div className="hero-cta">
          <Link to="/essential-tools" className="btn-primary">
            Start Studying →
          </Link>
          <Link to="/methodology" className="btn-secondary">
            🎯 Exam Strategy
          </Link>
        </div>
      </div>

      <div className="page-container" style={{ paddingTop: 0 }}>
        {/* Progress Tracker */}
        <ProgressTracker />

        {/* Overview Banner */}
        <div className="overview-banner">
          <div>
            <h2>What to Expect on Exam Day</h2>
            <p>
              EX342 is a performance-based exam — no multiple choice. You are given a live RHEL
              system with real problems to diagnose and fix within 3 hours. Speed and accuracy
              with CLI tools is everything.
            </p>
            <div className="banner-tags">
              <span className="banner-tag red">Performance-Based</span>
              <span className="banner-tag blue">3 Hours</span>
              <span className="banner-tag green">Live RHEL System</span>
              <span className="banner-tag orange">No Multiple Choice</span>
            </div>
          </div>
          <div className="banner-score">
            <div className="score-ring">
              <span className="score-num">210</span>
              <span className="score-label">Pass Score</span>
            </div>
          </div>
        </div>

        {/* Topic Grid */}
        <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '16px' }}>
          All Study Topics
        </h2>
        <div className="section-grid">
          {sections.map(s => (
            <Link
              key={s.to}
              to={s.to}
              className="section-card"
              style={{ '--card-accent': s.accent, '--icon-bg': s.iconBg }}
            >
              <div className="card-header">
                <div className="card-icon-wrap">{s.icon}</div>
                <span className="card-number">{s.num}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="card-footer">
                <div className="card-tags">
                  {s.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <span className="card-arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
