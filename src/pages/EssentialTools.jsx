import { Link } from 'react-router-dom'
import CommandCard from '../components/CommandCard'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import SectionTitle from '../components/SectionTitle'

const systemTools = [
  { cmd: 'top', description: 'Real-time process viewer: CPU, memory usage per process' },
  { cmd: 'htop', description: 'Interactive process viewer with color UI (install with dnf)' },
  { cmd: 'atop', description: 'Advanced system & process monitor with historical data' },
  { cmd: 'ps aux', description: 'Snapshot of all running processes with CPU/memory %' },
  { cmd: 'pidstat 1', description: 'Per-process CPU statistics, refreshed every 1 second' },
  { cmd: 'uptime', description: 'System uptime and 1/5/15-minute load averages' },
  { cmd: 'w', description: 'Who is logged in and what they are doing' },
  { cmd: 'free -m', description: 'Memory usage in megabytes (total, used, free, buffers)' },
  { cmd: 'vmstat 1 5', description: 'Virtual memory stats: CPU, I/O, memory every 1s for 5 rounds' },
  { cmd: 'iostat -xz 1', description: 'I/O stats per device with extended info, refreshed every second' },
  { cmd: 'iotop', description: 'Real-time disk I/O per process (requires root)' },
]

const logTools = [
  { cmd: 'journalctl -xe', description: 'Show last journal entries with full context and errors' },
  { cmd: 'journalctl -f', description: 'Follow (tail) the live system journal stream' },
  { cmd: 'journalctl --since "1 hour ago"', description: 'Show logs from the past hour' },
  { cmd: 'journalctl -b', description: 'Show logs from the current boot only' },
  { cmd: 'tail -f /var/log/messages', description: 'Follow the main system log in real-time' },
  { cmd: 'grep -i error /var/log/messages', description: 'Search for error lines case-insensitively' },
  { cmd: 'awk \'{print $5}\' /var/log/secure | sort | uniq -c', description: 'Count auth events by service in secure log' },
]

const debugTools = [
  { cmd: 'strace -p <pid>', description: 'Attach to a running process and trace all system calls' },
  { cmd: 'strace -e trace=open,read ls', description: 'Trace only file open and read syscalls for ls' },
  { cmd: 'ltrace ./myapp', description: 'Trace library function calls (like printf, malloc)' },
  { cmd: 'ldd /usr/bin/sshd', description: 'List shared library dependencies of sshd' },
]

const pkgTools = [
  { cmd: 'rpm -qa | grep <name>', description: 'Check if a package is installed' },
  { cmd: 'rpm -V <package>', description: 'Verify package file integrity vs RPM database' },
  { cmd: 'rpm -qf /etc/nginx/nginx.conf', description: 'Find which package owns a file' },
  { cmd: 'dnf history', description: 'View history of all dnf install/remove operations' },
  { cmd: 'dnf history undo <id>', description: 'Undo a specific dnf transaction by ID' },
  { cmd: 'repoquery --requires <pkg>', description: 'Show dependencies of a package' },
]

export default function EssentialTools() {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div className="page-header">
        <div className="page-header-top">
          <div className="page-icon" style={{ background: 'rgba(204,0,0,0.1)', fontSize: '26px' }}>🛠️</div>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>SECTION 01</div>
            <h1>Understand & Use Essential Tools</h1>
          </div>
        </div>
        <p>
          Before you can troubleshoot anything, you need fluency with Linux diagnostic tools.
          These are the commands you'll reach for first on exam day — know them cold.
        </p>
        <div className="section-meta">
          <span className="meta-chip">⏱ ~45 min to study</span>
          <span className="meta-chip">📌 Appears on every exam scenario</span>
        </div>
      </div>

      <Callout type="warning" title="Exam tip">
        On EX342, you will not be told what the problem is. You must use these tools to discover
        it. Develop a habit: open a terminal and run <code>top</code>, <code>journalctl -xe</code>,
        and <code>df -h</code> before doing anything else.
      </Callout>

      {/* System Inspection */}
      <div className="content-section">
        <SectionTitle>System Inspection Tools</SectionTitle>
        <div className="command-grid">
          {systemTools.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
      </div>

      {/* Load average explanation */}
      <div className="content-section">
        <SectionTitle>Understanding Load Average</SectionTitle>
        <Callout type="info" title="What does load average mean?">
          Load average (from uptime/top) shows 1, 5, and 15-minute averages of processes waiting
          for CPU. A value equal to the number of CPU cores = 100% utilization. Values above
          core count mean the system is overloaded.
        </Callout>
        <CodeBlock
          lang="bash"
          title="Checking CPU count vs load average"
          code={`# Find number of CPUs
nproc
lscpu | grep "^CPU(s):"

# If load average > CPU count, you have a bottleneck
uptime
# Output: load average: 3.45, 2.10, 1.80
# On a 2-core system, 3.45 means 1-minute load is 172% — investigate!`}
        />
      </div>

      {/* Log Analysis */}
      <div className="content-section">
        <SectionTitle>File & Log Analysis</SectionTitle>
        <div className="command-grid">
          {logTools.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Real-world log investigation workflow"
          code={`# Step 1: Check journal for errors since last boot
journalctl -b -p err

# Step 2: Look at a specific service
journalctl -u httpd.service --since "30 min ago"

# Step 3: Follow in real time while reproducing issue
journalctl -f

# Step 4: Check traditional log files
tail -100 /var/log/messages | grep -E 'err|fail|warn'
grep "authentication failure" /var/log/secure`}
        />
      </div>

      {/* Debugging Tools */}
      <div className="content-section">
        <SectionTitle>Debugging Tools (Advanced)</SectionTitle>
        <div className="command-grid">
          {debugTools.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <Callout type="info" title="When to use strace">
          Use <code>strace</code> when a process is failing silently — no error output, no log
          entries. It reveals exactly what system calls are failing (permission denied on a file,
          missing socket, etc.).
        </Callout>
        <CodeBlock
          lang="bash"
          title="strace deep-dive example"
          code={`# Trace a failing service start and save to file
strace -o /tmp/sshd.trace -ff /usr/sbin/sshd -d

# Look for failures in the trace
grep -E 'ENOENT|EPERM|EACCES' /tmp/sshd.trace

# Attach to already-running process (PID 1234)
strace -p 1234

# Count syscall frequency
strace -c ls /etc 2>&1`}
        />
      </div>

      {/* Package Tools */}
      <div className="content-section">
        <SectionTitle>Package Management Tools</SectionTitle>
        <div className="command-grid">
          {pkgTools.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <Callout type="warning" title="rpm -V is critical">
          When a service stops working after nothing changed, run <code>rpm -V &lt;package&gt;</code>.
          If files show <code>5</code> (checksum mismatch) or <code>M</code> (permissions changed),
          the package has been tampered with. Reinstall with <code>dnf reinstall &lt;package&gt;</code>.
        </Callout>
      </div>

      {/* Quick Reference Table */}
      <div className="content-section">
        <SectionTitle>Quick Reference: What Tool for What Problem?</SectionTitle>
        <div className="tool-table-wrap">
          <table className="tool-table">
            <thead>
              <tr>
                <th>Symptom</th>
                <th>First Tool</th>
                <th>Follow-up</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['System is slow', 'top / uptime', 'vmstat, sar, iostat'],
                ['Service not starting', 'journalctl -xe', 'systemctl status, strace'],
                ['High CPU usage', 'top (press P to sort)', 'pidstat, strace -p'],
                ['Disk full', 'df -h', 'du -sh /*, lsof +D /path'],
                ['Memory issues', 'free -m', 'vmstat, /proc/meminfo'],
                ['Network unreachable', 'ip a, ip route', 'ping, traceroute, ss'],
                ['File missing / corrupt', 'rpm -V <pkg>', 'strace, ldd, lsof'],
                ['Login failing', '/var/log/secure', 'grep "Failed", ausearch'],
              ].map(([sym, first, followup]) => (
                <tr key={sym}>
                  <td style={{ color: 'var(--text-primary)', fontWeight: '500' }}>{sym}</td>
                  <td><span className="tool-cmd">{first}</span></td>
                  <td><span className="tool-cmd">{followup}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
