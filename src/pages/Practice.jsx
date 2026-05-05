import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import SectionTitle from '../components/SectionTitle'
import ScenarioCard from '../components/ScenarioCard'

const weekPlan = [
  {
    day: 'Day 1–2',
    focus: 'Tools & Boot',
    tasks: [
      'Practice top, htop, ps, vmstat, iostat, journalctl until they are automatic',
      'Simulate boot failure: corrupt /etc/fstab, then fix it',
      'Practice rd.break root password reset 3 times',
      'Break and fix GRUB configuration',
    ],
  },
  {
    day: 'Day 3–4',
    focus: 'Performance & Services',
    tasks: [
      'Generate CPU stress with: stress --cpu 4 & (install via dnf)',
      'Identify and kill the stress process with top + kill',
      'Fill disk with: dd if=/dev/zero of=/tmp/bigfile bs=1M count=5000',
      'Break and fix a service (httpd): misconfigure Listen port, diagnose, fix',
      'Practice systemctl enable/disable/mask',
    ],
  },
  {
    day: 'Day 5–6',
    focus: 'Network & Storage',
    tasks: [
      'Disconnect network interface with: nmcli device disconnect eth0, then restore',
      'Break DNS: echo "nameserver 1.2.3.4" > /etc/resolv.conf, then fix',
      'Add a firewall rule and test connectivity',
      'Create an LVM volume, mount it, extend it',
      'Corrupt an ext4 filesystem with dd and repair with e2fsck',
    ],
  },
  {
    day: 'Day 7',
    focus: 'Security & Full Simulation',
    tasks: [
      'Move a file into /var/www/html from /tmp (breaks SELinux context), fix with restorecon',
      'Lock a user account, diagnose login failure, unlock',
      'Run a full timed simulation: pick 5 scenarios from this guide, solve them in 30 minutes',
      'Review any scenarios where you hesitated',
    ],
  },
]

const labSetup = `# Minimal lab setup with one RHEL 9 VM

# Install stress testing tools
dnf install -y stress-ng sysstat iotop htop nmap-ncat

# Create a test user
useradd testuser && passwd testuser

# Create test directories for practice
mkdir -p /srv/web /srv/data /opt/testapp

# Install and enable a service to practice with
dnf install -y httpd
systemctl enable --now httpd`

const breakScripts = `# === BREAK SCRIPT 1: Corrupt fstab ===
# Run this to create the problem:
echo "/dev/nonexistent /broken ext4 defaults 0 0" >> /etc/fstab
# Your job: boot system, fix fstab, make it boot cleanly

# === BREAK SCRIPT 2: Block port with firewall ===
# This prevents httpd from being reached:
firewall-cmd --remove-service=http
# Your job: diagnose why httpd isn't reachable, fix the firewall

# === BREAK SCRIPT 3: Wrong SELinux context ===
# Move (not copy) a file to web directory — context won't follow
mv /tmp/index.html /var/www/html/index.html
# Your job: diagnose SELinux denial, fix with restorecon

# === BREAK SCRIPT 4: Lock a user account ===
passwd -l testuser
# Your job: testuser can't log in — diagnose and fix

# === BREAK SCRIPT 5: Service with bad config ===
sed -i 's/Listen 80/Listen 99999/' /etc/httpd/conf/httpd.conf
# Your job: httpd fails to start — diagnose, fix port, restart`

export default function Practice() {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div className="page-header">
        <div className="page-header-top">
          <div className="page-icon" style={{ background: 'rgba(61,214,140,0.1)', fontSize: '26px' }}>🧪</div>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>SECTION 10</div>
            <h1>Hands-On Practice Plan</h1>
          </div>
        </div>
        <p>
          EX342 is a performance exam. The only way to prepare is by actually breaking and fixing
          systems — not just reading. Here is a structured 7-day practice plan.
        </p>
        <div className="section-meta">
          <span className="meta-chip">⏱ 7-day plan</span>
          <span className="meta-chip">🔥 Do the labs — not just reading</span>
        </div>
      </div>

      <Callout type="success" title="The golden rule of exam prep">
        For every hour you spend reading about a concept, spend 2 hours breaking and fixing it
        in a real VM. Muscle memory beats memorization on a performance exam.
      </Callout>

      {/* Lab Setup */}
      <div className="content-section">
        <SectionTitle>Lab Environment Setup</SectionTitle>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '12px' }}>
          You need a RHEL 9 (or CentOS Stream 9 / AlmaLinux 9) virtual machine. Use VirtualBox,
          VMware, or KVM. Snapshots are essential — take one before each break scenario.
        </p>
        <CodeBlock lang="bash" title="Lab setup commands" code={labSetup} />
        <Callout type="info" title="Use VM snapshots religiously">
          Before every break scenario: snapshot. After fixing: compare your fix to the solution.
          This lets you repeat the same scenario 10 times until it is automatic.
        </Callout>
      </div>

      {/* 7-Day Plan */}
      <div className="content-section">
        <SectionTitle>7-Day Study Plan</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {weekPlan.map(({ day, focus, tasks }) => (
            <div key={day} style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              overflow: 'hidden',
            }}>
              <div style={{
                background: 'var(--bg-elevated)',
                borderBottom: '1px solid var(--border)',
                padding: '14px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--rh-red-light)', fontWeight: '700', fontSize: '13px' }}>{day}</span>
                <span style={{ fontWeight: '700', fontSize: '15px' }}>{focus}</span>
              </div>
              <ul style={{ padding: '16px 20px 16px 36px', display: 'flex', flexDirection: 'column', gap: '8px', listStyleType: 'disc' }}>
                {tasks.map((task, i) => (
                  <li key={i} style={{ color: 'var(--text-secondary)', fontSize: '13.5px', lineHeight: '1.5' }}>{task}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Break Scripts */}
      <div className="content-section">
        <SectionTitle>Break Scenarios — Ready to Run</SectionTitle>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '12px' }}>
          Copy any of these one-liners to intentionally break your system. Then diagnose and fix
          it from scratch without looking at the solution.
        </p>
        <CodeBlock lang="bash" title="Break scenarios" code={breakScripts} />
      </div>

      {/* Full Sim Scenarios */}
      <div className="content-section">
        <SectionTitle>Full Simulation Scenarios</SectionTitle>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '12px' }}>
          These simulate the multi-step, combined problems you will face on the real exam.
          Time yourself — aim for under 15 minutes each.
        </p>
        <div className="scenario-list">
          <ScenarioCard
            title="Disk Full + Service Down (Combined)"
            difficulty="hard"
            problem="Server running httpd. Users report 500 errors. After checking, you find disk is 100% full and httpd logs show write failures."
            steps={[
              'Confirm with: df -h — find the full filesystem',
              'Find the space consumer: du -sh /var/* | sort -rh | head -10',
              'Common culprit: /var/log is huge — check journalctl --disk-usage',
              'Clean old logs: journalctl --vacuum-time=7d',
              'Or find and delete large temp files: find /tmp -size +100M -delete',
              'After freeing space: systemctl restart httpd',
              'Verify: df -h && systemctl status httpd',
            ]}
            commands={['df -h', 'du -sh /var/* | sort -rh', 'journalctl --vacuum-time=7d', 'systemctl restart httpd']}
          />
          <ScenarioCard
            title="SELinux + Wrong Port (Combined)"
            difficulty="hard"
            problem="nginx is configured on port 8080 (non-standard). SELinux is blocking it and the firewall doesn't have the port open."
            steps={[
              'systemctl status nginx — see error: bind() to port 8080 failed',
              'Check SELinux allows port 8080 for http: semanage port -l | grep http_port',
              'Add port 8080 to SELinux http ports: semanage port -a -t http_port_t -p tcp 8080',
              'Restart nginx: systemctl restart nginx',
              'Check firewall: firewall-cmd --list-all',
              'Open port 8080: firewall-cmd --permanent --add-port=8080/tcp && firewall-cmd --reload',
              'Test: curl http://localhost:8080',
            ]}
            commands={['semanage port -l | grep http_port', 'semanage port -a -t http_port_t -p tcp 8080', 'firewall-cmd --permanent --add-port=8080/tcp', 'firewall-cmd --reload']}
          />
          <ScenarioCard
            title="NFS Mount Failure at Boot (fstab)"
            difficulty="medium"
            problem="System drops to emergency mode. An NFS server in /etc/fstab is unreachable."
            steps={[
              'Read the emergency mode error: "Failed to mount /data/nfs"',
              'Remount root read-write: mount -o remount,rw /',
              'Edit fstab: vi /etc/fstab',
              'Find the NFS entry and add "nofail,_netdev,x-systemd.automount" to options',
              'Or comment out the NFS entry temporarily',
              'Test: mount -a',
              'Reboot to confirm clean boot',
            ]}
            commands={['mount -o remount,rw /', 'vi /etc/fstab', 'mount -a', 'systemctl reboot']}
          />
        </div>
      </div>

      {/* Final Tips */}
      <div className="content-section">
        <SectionTitle>Exam Day Tips</SectionTitle>
        <div className="tips-grid">
          {[
            { icon: '⏰', title: 'Time Management', desc: 'Allocate ~18 minutes per task. If stuck after 10 min, move on and come back. Partial credit exists.' },
            { icon: '📖', title: 'Read Every Task Twice', desc: 'Misreading a task is the biggest time waster. Read, understand, then act.' },
            { icon: '🔄', title: 'Persist Across Reboots', desc: 'Always use permanent solutions: systemctl enable, firewall-cmd --permanent, semanage not chcon.' },
            { icon: '🧹', title: 'Verify After Fixes', desc: 'After every fix: test the exact thing that was broken. Then reboot if time allows to confirm persistence.' },
            { icon: '📡', title: 'man is Available', desc: 'man pages and --help are available during the exam. Use them for flag syntax — never guess.' },
            { icon: '🎯', title: 'Focus on What You Know', desc: 'Complete easy tasks first. Build confidence. Come back to hard ones with remaining time.' },
          ].map(t => (
            <div key={t.title} className="tip-card">
              <span className="tip-icon">{t.icon}</span>
              <h4>{t.title}</h4>
              <p>{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
