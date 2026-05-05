import { Link } from 'react-router-dom'
import CommandCard from '../components/CommandCard'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import SectionTitle from '../components/SectionTitle'
import ScenarioCard from '../components/ScenarioCard'

const systemctlCmds = [
  { cmd: 'systemctl status <service>', description: 'Detailed service status: active/failed, PID, recent logs' },
  { cmd: 'systemctl start <service>', description: 'Start a service immediately (does not persist across reboots)' },
  { cmd: 'systemctl stop <service>', description: 'Stop a running service' },
  { cmd: 'systemctl restart <service>', description: 'Stop and start the service' },
  { cmd: 'systemctl reload <service>', description: 'Reload config without restarting (if service supports it)' },
  { cmd: 'systemctl enable --now <service>', description: 'Enable at boot AND start immediately (one command)' },
  { cmd: 'systemctl disable <service>', description: 'Prevent service from starting at boot' },
  { cmd: 'systemctl mask <service>', description: 'Completely prevent a service from starting (even manually)' },
  { cmd: 'systemctl list-units --failed', description: 'List all failed units — great first diagnostic' },
  { cmd: 'systemctl list-dependencies <service>', description: 'Show what a service depends on' },
  { cmd: 'systemctl daemon-reload', description: 'Reload systemd unit files after editing them' },
]

const journalCmds = [
  { cmd: 'journalctl -u httpd.service', description: 'Show all logs for the Apache service' },
  { cmd: 'journalctl -u httpd -f', description: 'Follow Apache logs in real time' },
  { cmd: 'journalctl -u httpd --since "5 min ago"', description: 'Show Apache logs from the last 5 minutes' },
  { cmd: 'journalctl -xe', description: 'Show last entries with extra info and errors highlighted' },
  { cmd: 'journalctl -p err', description: 'Show only error-level and above log messages' },
  { cmd: 'journalctl -b', description: 'Logs from current boot only' },
  { cmd: 'journalctl -b -1', description: 'Logs from the previous boot (useful after a crash)' },
]

export default function Services() {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div className="page-header">
        <div className="page-header-top">
          <div className="page-icon" style={{ background: 'rgba(0,212,255,0.1)', fontSize: '26px' }}>⚙️</div>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>SECTION 07</div>
            <h1>Service Management</h1>
          </div>
        </div>
        <p>
          In RHEL, everything runs under systemd. A broken service is one of the most common
          exam scenarios — master <code>systemctl</code> and <code>journalctl</code> to diagnose
          and fix it in under 2 minutes.
        </p>
        <div className="section-meta">
          <span className="meta-chip">⏱ ~40 min to study</span>
          <span className="meta-chip">📌 Very common on exam</span>
        </div>
      </div>

      <div className="content-section">
        <SectionTitle>systemctl Commands</SectionTitle>
        <div className="command-grid">
          {systemctlCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Standard service diagnosis flow"
          code={`# 1. Check status (read ALL the output — it has clues)
systemctl status httpd.service

# 2. If failed, read the logs
journalctl -xe -u httpd.service

# 3. Try to start and watch for errors
systemctl start httpd.service; journalctl -f -u httpd &

# 4. Make sure it's enabled to start at boot
systemctl is-enabled httpd.service

# 5. Enable at boot AND start now (one command)
systemctl enable --now httpd.service

# 6. After config changes to a unit file:
systemctl daemon-reload
systemctl restart httpd.service`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>journalctl Log Analysis</SectionTitle>
        <div className="command-grid">
          {journalCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <Callout type="info" title="journalctl -xe is your best friend">
          Always run <code>journalctl -xe</code> first when a service fails. The <code>-x</code>
          flag adds explanatory notes and <code>-e</code> jumps to the end of the log.
          The error is almost always visible there.
        </Callout>
      </div>

      <div className="content-section">
        <SectionTitle>Understanding Unit Files</SectionTitle>
        <CodeBlock
          lang="ini"
          title="Anatomy of a systemd unit file"
          code={`# Location: /etc/systemd/system/myapp.service
# (or /lib/systemd/system/ for packaged services)

[Unit]
Description=My Application
After=network.target         # Start after network is ready
Requires=postgresql.service  # Hard dependency — both or neither
Wants=redis.service          # Soft dependency — starts if possible

[Service]
Type=simple                  # Process type (simple, forking, oneshot, notify)
User=myapp                   # Run as this user
WorkingDirectory=/opt/myapp
ExecStart=/opt/myapp/bin/start    # Command to start
ExecStop=/opt/myapp/bin/stop      # Command to stop (optional)
Restart=on-failure               # Auto-restart if it crashes
RestartSec=5                     # Wait 5s before restarting

[Install]
WantedBy=multi-user.target   # Enable in this target (runlevel 3 equivalent)`}
        />
        <Callout type="warning" title="Always daemon-reload after editing unit files">
          If you edit a <code>.service</code> file, you MUST run
          <code>systemctl daemon-reload</code> before your changes take effect.
          Forgetting this is a common exam mistake.
        </Callout>
      </div>

      <div className="content-section">
        <SectionTitle>Systemd Targets (Runlevels)</SectionTitle>
        <div className="tool-table-wrap">
          <table className="tool-table">
            <thead>
              <tr><th>Target</th><th>Old Runlevel</th><th>Description</th></tr>
            </thead>
            <tbody>
              {[
                ['poweroff.target', '0', 'Shutdown the system'],
                ['rescue.target', '1', 'Single-user mode, minimal services'],
                ['multi-user.target', '3', 'Multi-user, no GUI — most servers use this'],
                ['graphical.target', '5', 'Multi-user with GUI (X11/Wayland)'],
                ['reboot.target', '6', 'Reboot the system'],
                ['emergency.target', '-', 'Emergency shell — bare minimum, root only'],
              ].map(([target, rl, desc]) => (
                <tr key={target}>
                  <td><code className="tool-cmd">{target}</code></td>
                  <td style={{ color: 'var(--accent-yellow)', fontFamily: 'var(--font-mono)' }}>{rl}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '12.5px' }}>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="content-section">
        <SectionTitle>Practice Scenarios</SectionTitle>
        <div className="scenario-list">
          <ScenarioCard
            title="Service not starting"
            difficulty="medium"
            problem="httpd fails to start. systemctl start httpd returns no output but status shows failed."
            steps={[
              'Check status: systemctl status httpd',
              'Read the "Active:" line and any error messages shown',
              'Check full logs: journalctl -xe -u httpd',
              'Common causes: port already in use, config syntax error, SELinux',
              'Test Apache config: apachectl configtest',
              'Check if port 80 is in use: ss -tulnp | grep :80',
              'Fix the issue, then: systemctl start httpd',
            ]}
            commands={['systemctl status httpd', 'journalctl -xe -u httpd', 'apachectl configtest', 'ss -tulnp | grep :80']}
          />
          <ScenarioCard
            title="Service not enabled at boot"
            difficulty="easy"
            problem="After a reboot, a service that was running is now stopped. It was never enabled."
            steps={[
              'Check if the service is enabled: systemctl is-enabled <service>',
              'If output is "disabled", enable it: systemctl enable <service>',
              'To enable AND start in one command: systemctl enable --now <service>',
              'Verify: systemctl is-enabled <service> (should now say "enabled")',
            ]}
            commands={['systemctl is-enabled httpd', 'systemctl enable --now httpd']}
          />
          <ScenarioCard
            title="Misconfigured unit file"
            difficulty="hard"
            problem="Custom service fails with 'Failed to parse unit file'. The unit file has a syntax error."
            steps={[
              'Check error: journalctl -xe',
              'Find the unit file location: systemctl cat <service>',
              'Edit the file: vi /etc/systemd/system/<service>.service',
              'Fix the syntax error (common: wrong section headers, missing =, wrong ExecStart path)',
              'Reload systemd: systemctl daemon-reload',
              'Start the service: systemctl start <service>',
              'Enable at boot: systemctl enable <service>',
            ]}
            commands={['systemctl cat myapp.service', 'vi /etc/systemd/system/myapp.service', 'systemctl daemon-reload', 'systemctl start myapp']}
          />
        </div>
      </div>
    </div>
  )
}
