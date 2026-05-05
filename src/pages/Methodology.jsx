import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import SectionTitle from '../components/SectionTitle'

const goldenRules = [
  {
    icon: '📋',
    title: 'Logs First, Always',
    desc: 'Before touching any config file or restarting anything, read the logs. journalctl -xe tells you what went wrong 80% of the time.',
  },
  {
    icon: '🔬',
    title: 'Verify, Never Guess',
    desc: 'If you think the problem is DNS, prove it with dig. If you think it is SELinux, prove it with getenforce and audit2why. Never make assumptions.',
  },
  {
    icon: '📝',
    title: 'Check Recent Changes',
    desc: 'Ask: what changed recently? dnf history, git log, /var/log/messages. Most outages are caused by a recent change, not spontaneous failure.',
  },
  {
    icon: '🧪',
    title: 'Reproduce Before Fixing',
    desc: 'If you cannot reproduce the problem, you cannot verify your fix. Take 30 seconds to reproduce it before changing anything.',
  },
  {
    icon: '🔒',
    title: 'Change One Thing at a Time',
    desc: 'Never make multiple changes simultaneously. If you do, you will not know which one fixed it — or which one caused a new problem.',
  },
  {
    icon: '✅',
    title: 'Verify the Fix Works',
    desc: 'After fixing, always verify: restart the service, reboot if needed, test the exact failing scenario. Do not assume — confirm.',
  },
]

export default function Methodology() {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div className="page-header">
        <div className="page-header-top">
          <div className="page-icon" style={{ background: 'rgba(204,0,0,0.1)', fontSize: '26px' }}>🎯</div>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>SECTION 09 · CRITICAL</div>
            <h1>Troubleshooting Methodology</h1>
          </div>
        </div>
        <p>
          This is the most important section. Technical knowledge alone won't pass EX342.
          You need a <strong>systematic approach</strong> that works under time pressure on a
          system you've never seen before.
        </p>
        <div className="section-meta">
          <span className="meta-chip">⏱ ~30 min to study</span>
          <span className="meta-chip">🚨 Read this twice</span>
        </div>
      </div>

      <Callout type="danger" title="The #1 reason people fail EX342">
        Jumping straight to fixing without understanding. You change something, something else
        breaks, now you have two problems and less time. Always understand before you fix.
      </Callout>

      {/* The Process */}
      <div className="content-section">
        <SectionTitle>The 5-Step Systematic Approach</SectionTitle>
        <div className="steps-list">
          {[
            {
              h: 'Identify Symptoms (not assumptions)',
              p: 'What exactly is failing? What is the exact error? Who reported it, when did it start? Write this down mentally. "The website is down" is a symptom. "httpd reports exit code 1 and port 80 shows no listener" is a diagnosis.',
            },
            {
              h: 'Check Logs First — Before Touching Anything',
              p: 'journalctl -xe, /var/log/messages, service-specific logs. Read ALL the output. Look for the first error, not the last one — cascading failures hide the root cause.',
            },
            {
              h: 'Narrow Down the Layer',
              p: 'Is it hardware (dmesg), kernel (dmesg, /proc), OS service (systemctl), application config, network, storage, or security (SELinux/permissions)? Work through layers methodically.',
            },
            {
              h: 'Reproduce and Isolate',
              p: 'Reproduce the problem deliberately. Then test your hypothesis by temporarily removing one variable (e.g., setenforce 0 to rule out SELinux). If it stops failing → that was the layer.',
            },
            {
              h: 'Fix, Verify, and Make it Persistent',
              p: 'Apply the fix. Test it. Then ensure it persists across reboots: use systemctl enable, not just start. Use semanage fcontext, not just chcon. Use permanent firewall rules. Verify with a reboot if time allows.',
            },
          ].map((s, i) => (
            <div key={i} className="step-item">
              <div className="step-num">{i + 1}</div>
              <div className="step-body">
                <h4>{s.h}</h4>
                <p>{s.p}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Golden Rules */}
      <div className="content-section">
        <SectionTitle>The Golden Rules</SectionTitle>
        <div className="tips-grid">
          {goldenRules.map(r => (
            <div key={r.title} className="tip-card">
              <span className="tip-icon">{r.icon}</span>
              <h4>{r.title}</h4>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Layer Model */}
      <div className="content-section">
        <SectionTitle>The Diagnostic Layer Model</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { layer: 'Application Layer', tools: 'App logs, config test, strace', color: 'var(--accent-blue)' },
            { layer: 'Service / systemd', tools: 'systemctl status, journalctl -xe', color: 'var(--accent-cyan)' },
            { layer: 'Security (SELinux/ACL)', tools: 'ausearch, audit2why, ls -laZ', color: 'var(--accent-yellow)' },
            { layer: 'Network', tools: 'ip a, ss, firewall-cmd, ping', color: 'var(--accent-green)' },
            { layer: 'Storage / Filesystem', tools: 'df -h, mount, lsblk, fsck', color: 'var(--accent-purple)' },
            { layer: 'OS / Kernel', tools: 'dmesg, sysctl, /proc', color: 'var(--accent-orange)' },
            { layer: 'Hardware', tools: 'dmesg, lshw, smartctl, ipmitool', color: 'var(--rh-red-light)' },
          ].map(({ layer, tools, color }, i) => (
            <div key={layer} style={{
              display: 'flex', alignItems: 'center', gap: '16px',
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderLeft: `3px solid ${color}`,
              borderRadius: '8px', padding: '12px 16px',
            }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', minWidth: '24px' }}>L{7 - i}</span>
              <span style={{ fontWeight: '600', fontSize: '14px', minWidth: '200px', color }}>{layer}</span>
              <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>{tools}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Exam-day checklist */}
      <div className="content-section">
        <SectionTitle>Exam-Day First Actions Checklist</SectionTitle>
        <Callout type="success" title="Do this first on every exam task">
          The first 60 seconds of every task should be the same: orient yourself before acting.
        </Callout>
        <CodeBlock
          lang="bash"
          title="60-second system orientation script"
          code={`# Run these FIRST on any exam system before touching anything:

# 1. What's failing right now?
systemctl list-units --failed

# 2. Any recent errors?
journalctl -xe --no-pager | tail -30

# 3. System resources OK?
uptime && free -m && df -h

# 4. Network up?
ip a && ip route show

# 5. SELinux mode?
getenforce

# 6. What services are supposed to be running?
systemctl list-units --type=service --state=running

# Now you have context. Start working.`}
        />
      </div>

      {/* Common Mistakes */}
      <div className="content-section">
        <SectionTitle>Common Exam Mistakes to Avoid</SectionTitle>
        <div className="tool-table-wrap">
          <table className="tool-table">
            <thead>
              <tr><th>Mistake</th><th>Why It's Wrong</th><th>Correct Approach</th></tr>
            </thead>
            <tbody>
              {[
                ['setenforce 0 and leave it', 'Permissive mode is not a fix — you lose marks', 'Fix SELinux context, then setenforce 1'],
                ['Editing config then forgetting daemon-reload', 'systemd still uses the old unit file', 'Always: systemctl daemon-reload after editing units'],
                ['Using /dev/sdX in /etc/fstab', 'Device names change after reboot', 'Use UUID= from blkid'],
                ['systemctl start but not enable', 'Service stops after reboot', 'Use systemctl enable --now'],
                ['Disabling firewalld instead of opening port', 'Leaves system insecure, may fail exam', 'Use firewall-cmd --permanent --add-port'],
                ['Changing wrong file (wrong hostname/instance)', 'Wastes time, breaks other things', 'Always read the task carefully, check hostname'],
              ].map(([m, w, c]) => (
                <tr key={m}>
                  <td style={{ color: '#ff6666', fontWeight: '600', fontSize: '12.5px' }}>{m}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{w}</td>
                  <td style={{ color: 'var(--accent-green)', fontSize: '12px' }}>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
