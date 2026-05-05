import { Link } from 'react-router-dom'
import CommandCard from '../components/CommandCard'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import SectionTitle from '../components/SectionTitle'
import ScenarioCard from '../components/ScenarioCard'

const cpuCmds = [
  { cmd: 'top', description: 'Interactive process viewer — press P to sort by CPU, M for memory' },
  { cmd: 'htop', description: 'Color-coded, mouse-friendly version of top' },
  { cmd: 'mpstat -P ALL 1', description: 'Per-CPU statistics every second — spot unbalanced load' },
  { cmd: 'pidstat -u 1', description: 'Per-process CPU usage statistics, refreshed every second' },
  { cmd: 'uptime', description: 'Load averages for 1, 5, and 15 minutes' },
  { cmd: 'sar -u 1 5', description: 'CPU utilization: user, system, iowait, idle over 5 samples' },
]

const memCmds = [
  { cmd: 'free -m', description: 'Memory overview: total, used, free, shared, buffers/cache' },
  { cmd: 'vmstat 1 5', description: 'Virtual memory: swapping (si/so), CPU idle, block I/O' },
  { cmd: 'sar -r 1 5', description: 'Memory statistics: used%, commit%, swap usage' },
  { cmd: 'cat /proc/meminfo', description: 'Detailed kernel memory breakdown (MemFree, Cached, Buffers...)' },
  { cmd: 'smem -r', description: 'Shows real memory usage per process (PSS — proportional)' },
]

const diskCmds = [
  { cmd: 'iostat -xz 1', description: 'Extended I/O stats: await, %util per disk. >20ms await = problem' },
  { cmd: 'iotop -o', description: 'Show only processes currently doing I/O with rates' },
  { cmd: 'df -hT', description: 'Disk space usage with filesystem type' },
  { cmd: 'du -sh /var/*', description: 'Summarize directory sizes under /var' },
  { cmd: 'lsof +D /path', description: 'Find all open file handles in a directory (great for "disk full" bugs)' },
]

const perfTools = [
  { cmd: 'sar -A', description: 'All system activity: CPU, memory, I/O, network in one report' },
  { cmd: 'tuned-adm list', description: 'List all available tuning profiles' },
  { cmd: 'tuned-adm active', description: 'Show currently active tuning profile' },
  { cmd: 'tuned-adm profile throughput-performance', description: 'Apply high-throughput performance profile' },
  { cmd: 'perf top', description: 'Live CPU performance counter analysis — identify hot functions' },
  { cmd: 'perf stat ls', description: 'Run ls and show hardware counter stats' },
]

export default function Performance() {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div className="page-header">
        <div className="page-header-top">
          <div className="page-icon" style={{ background: 'rgba(74,158,255,0.1)', fontSize: '26px' }}>📊</div>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>SECTION 03</div>
            <h1>System Performance Analysis</h1>
          </div>
        </div>
        <p>
          Performance troubleshooting is about methodically identifying the bottleneck: is it CPU,
          memory, disk, or network? Use data, not intuition.
        </p>
        <div className="section-meta">
          <span className="meta-chip">⏱ ~50 min to study</span>
          <span className="meta-chip">🔥 High exam frequency</span>
        </div>
      </div>

      <Callout type="info" title="Performance analysis flow">
        Start with <code>top</code> for a 10-second overview. High %wa (iowait) → disk problem.
        High %us → CPU/app problem. Low free memory + high si/so in vmstat → swap thrashing.
      </Callout>

      {/* CPU */}
      <div className="content-section">
        <SectionTitle>CPU Analysis</SectionTitle>
        <div className="command-grid">
          {cpuCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="CPU diagnosis workflow"
          code={`# Check load vs. CPU count
nproc && uptime

# Find the CPU-hungry process
top          # press Shift+P to sort by CPU
ps aux --sort=-%cpu | head -10

# Check per-CPU to detect unbalanced IRQ
mpstat -P ALL 1 3

# Get historical CPU data
sar -u -f /var/log/sa/sa$(date +%d)     # today's data
sar -u -s 08:00:00 -e 09:00:00          # specific window`}
        />
        <Callout type="warning" title="iowait vs CPU wait">
          <code>%wa</code> (iowait) in <code>top</code> does NOT mean disk is slow — it means
          CPU is idle waiting for I/O. Verify with iostat. If <code>await</code> for a device
          is &gt;20ms, the disk is the bottleneck.
        </Callout>
      </div>

      {/* Memory */}
      <div className="content-section">
        <SectionTitle>Memory Analysis</SectionTitle>
        <div className="command-grid">
          {memCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Diagnosing memory pressure"
          code={`# Quick overview
free -m

# Watch swap activity (si/so columns = swap in/out pages/s)
vmstat 1 10

# If si/so > 0 constantly, you're swap-thrashing
# Find the memory hog:
ps aux --sort=-%mem | head -10

# Detailed: see cache vs actual used
cat /proc/meminfo | grep -E 'MemFree|MemAvailable|Cached|SwapFree'

# OOM killer history (killed processes due to OOM)
journalctl -k | grep -i 'oom'
dmesg | grep -i 'oom\|killed process'`}
        />
      </div>

      {/* Disk I/O */}
      <div className="content-section">
        <SectionTitle>Disk I/O Analysis</SectionTitle>
        <div className="command-grid">
          {diskCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Disk I/O diagnosis workflow"
          code={`# Check overall disk health
iostat -xz 1 5

# Key columns to watch:
#   await  = average I/O wait (ms) — healthy: <5ms SSD, <20ms HDD
#   %util  = device utilization — near 100% = saturated disk
#   r/s, w/s = reads/writes per second

# Find the process hammering disk
iotop -o

# Check for disk full
df -h

# Find what's filling a partition
du -sh /var/*  | sort -rh | head -10

# Files opened but not released (phantom disk usage after delete)
lsof +D /var/log`}
        />
      </div>

      {/* Performance Tuning */}
      <div className="content-section">
        <SectionTitle>Performance Tuning Tools</SectionTitle>
        <div className="command-grid">
          {perfTools.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <Callout type="success" title="tuned-adm for quick wins">
          On the exam, if asked to optimize a server for a specific workload, use
          <code>tuned-adm profile &lt;profile&gt;</code>. For databases: <code>throughput-performance</code>.
          For virtual machines: <code>virtual-guest</code>. For low latency: <code>latency-performance</code>.
        </Callout>
      </div>

      {/* Scenarios */}
      <div className="content-section">
        <SectionTitle>Practice Scenarios</SectionTitle>
        <div className="scenario-list">
          <ScenarioCard
            title="High CPU usage — identify culprit"
            difficulty="easy"
            problem="The system is sluggish. Users report everything is slow. CPU load average is 8 on a 4-core system."
            steps={[
              'Run: top — note the process at the top of CPU% column',
              'Press Shift+P in top to ensure CPU sort',
              'Note the PID of the offending process',
              'Run: ps aux -p <PID> to get command details',
              'If it is a runaway script: kill <PID> or kill -9 <PID>',
              'If a service: systemctl restart <service>',
              'Verify load drops with: watch uptime',
            ]}
            commands={['top', 'ps aux --sort=-%cpu | head -5', 'kill -9 <PID>', 'watch uptime']}
          />
          <ScenarioCard
            title="System slow — memory bottleneck"
            difficulty="medium"
            problem="Server is slow. free -m shows almost zero free memory and swap is being used heavily."
            steps={[
              'Confirm the issue: free -m (check Avail column — should be >10% of total)',
              'Check swap activity: vmstat 1 5 — look at si/so columns',
              'Find memory hog: ps aux --sort=-%mem | head -5',
              'Check for OOM events: journalctl -k | grep -i oom',
              'If a specific process: restart it or increase system RAM',
              'Short-term fix: sync; echo 3 > /proc/sys/vm/drop_caches (drop page cache)',
            ]}
            commands={['free -m', 'vmstat 1 5', 'ps aux --sort=-%mem | head -5', 'journalctl -k | grep oom']}
          />
          <ScenarioCard
            title="Disk latency causing slowdown"
            difficulty="hard"
            problem="Database queries are slow. No CPU pressure. Disk might be the issue."
            steps={[
              'Run: iostat -xz 1 — focus on await column for each disk',
              'If await > 20ms for HDD or > 5ms for SSD — disk is the bottleneck',
              'Run: iotop -o — find the process writing most to disk',
              'Check df -h for full filesystems',
              'If disk is full: find large files with du -sh /* | sort -rh',
              'Check for write-heavy logs: lsof | grep -i log',
            ]}
            commands={['iostat -xz 1', 'iotop -o', 'df -h', 'du -sh /var/* | sort -rh | head -10']}
          />
        </div>
      </div>
    </div>
  )
}
