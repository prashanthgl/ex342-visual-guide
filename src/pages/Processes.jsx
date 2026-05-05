import { Link } from 'react-router-dom'
import CommandCard from '../components/CommandCard'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import SectionTitle from '../components/SectionTitle'
import ScenarioCard from '../components/ScenarioCard'

const inspectCmds = [
  { cmd: 'ps aux', description: 'Full process listing with CPU%, MEM%, PID, command' },
  { cmd: 'ps aux --sort=-%cpu', description: 'Sort processes by CPU usage (highest first)' },
  { cmd: 'ps aux --sort=-%mem', description: 'Sort processes by memory usage (highest first)' },
  { cmd: 'ps -ef --forest', description: 'Show process tree with parent-child relationships' },
  { cmd: 'pstree -p', description: 'Visual process tree with PIDs' },
  { cmd: 'top -d 1', description: 'Live process view refreshed every 1 second' },
  { cmd: 'cat /proc/<pid>/status', description: 'Read process status from kernel proc filesystem' },
  { cmd: 'ls -la /proc/<pid>/fd', description: 'List all file descriptors open by a process' },
]

const controlCmds = [
  { cmd: 'kill <pid>', description: 'Send SIGTERM (graceful shutdown request) to a process' },
  { cmd: 'kill -9 <pid>', description: 'Send SIGKILL (force kill — cannot be ignored)' },
  { cmd: 'killall nginx', description: 'Kill all processes named "nginx" by name' },
  { cmd: 'pkill -u john', description: 'Kill all processes owned by user john' },
  { cmd: 'nice -n 10 mycommand', description: 'Start a command with lower priority (nice value 10)' },
  { cmd: 'renice -n 15 -p <pid>', description: 'Change priority of an already running process' },
  { cmd: 'ionice -c 3 -p <pid>', description: 'Set I/O scheduling class for a process (3=idle)' },
]

export default function Processes() {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div className="page-header">
        <div className="page-header-top">
          <div className="page-icon" style={{ background: 'rgba(255,68,68,0.1)', fontSize: '26px' }}>🔬</div>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>SECTION 08</div>
            <h1>Process Troubleshooting</h1>
          </div>
        </div>
        <p>
          Runaway processes, zombie processes, and hung applications all need different approaches.
          Understand the Unix process model and you'll handle them all confidently.
        </p>
        <div className="section-meta">
          <span className="meta-chip">⏱ ~35 min to study</span>
          <span className="meta-chip">📌 Common exam topic</span>
        </div>
      </div>

      <div className="content-section">
        <SectionTitle>Process Inspection</SectionTitle>
        <div className="command-grid">
          {inspectCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Reading ps aux output"
          code={`# ps aux columns:
# USER PID %CPU %MEM VSZ RSS TTY STAT START TIME COMMAND

# STAT field meanings:
# R = Running      S = Sleeping (interruptible)
# D = Uninterruptible sleep (usually I/O wait)
# Z = Zombie (dead but parent hasn't acknowledged)
# T = Stopped      I = Idle

# Find zombie processes
ps aux | grep 'Z'
ps aux | awk '$8 == "Z"'

# Find what a process has open
lsof -p <pid>

# Find which process owns a port
ss -tulnp | grep :8080
fuser 8080/tcp`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>Process Control & Priority</SectionTitle>
        <div className="command-grid">
          {controlCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Kill signals explained"
          code={`# Signal reference:
# SIGTERM (15) — Polite request to stop. Process can clean up. DEFAULT of kill
# SIGKILL (9)  — Forced kill. Cannot be caught or ignored. No cleanup.
# SIGHUP (1)   — Hangup. Many daemons reload config on HUP.
# SIGSTOP (19) — Pause process (cannot be ignored)
# SIGCONT (18) — Resume a paused process

# Best practice: always try SIGTERM first
kill <pid>
sleep 3
kill -9 <pid>  # Only if it didn't die

# Reload nginx config without downtime
kill -HUP $(cat /var/run/nginx.pid)
# or
nginx -s reload

# Nice values: -20 (highest priority) to +19 (lowest priority)
# Default is 0. Positive = lower priority = nicer to other processes
nice -n 15 backup-script.sh    # Run backup with low priority`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>Debugging Hanging Processes</SectionTitle>
        <Callout type="warning" title="D-state processes are serious">
          A process in <code>D</code> state (Uninterruptible Sleep) cannot be killed with
          <code>kill -9</code>. It is waiting for an I/O response from the kernel. Usually
          indicates a hung NFS mount, failing disk, or kernel driver bug.
        </Callout>
        <CodeBlock
          lang="bash"
          title="Debug a hanging process with strace"
          code={`# Attach strace to a running PID
strace -p <pid>

# What to look for:
# - Process stuck in read() or write() → I/O problem
# - Process stuck in futex() → waiting for a lock (potential deadlock)
# - Process calling select() or poll() → waiting for network event

# Get a quick syscall summary
strace -c -p <pid>
# Press Ctrl+C after a few seconds to see syscall frequency

# For multi-threaded app, trace all threads
strace -p <pid> -f

# Find all files the process has open
lsof -p <pid>

# Check if it's waiting for a network socket
ss -tulnp | grep <pid>`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>Zombie Processes</SectionTitle>
        <CodeBlock
          lang="bash"
          title="Identifying and handling zombies"
          code={`# Find zombie processes (status Z)
ps aux | awk '$8 ~ /Z/'

# Zombies can't be killed directly — they're already dead!
# They're waiting for their PARENT to call wait()
# Solution: find and signal the parent

# Get the parent PID
ps -o ppid= -p <zombie_pid>

# Signal the parent to collect the zombie
kill -CHLD <parent_pid>

# If parent is broken, restarting it will clean up zombies
# If parent is PID 1 (init/systemd), zombies will be adopted and cleaned
# A few zombies are normal — hundreds mean a broken application

# Orphan adoption: if parent dies, init (PID 1) adopts orphans`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>Practice Scenarios</SectionTitle>
        <div className="scenario-list">
          <ScenarioCard
            title="Kill a runaway process consuming 100% CPU"
            difficulty="easy"
            problem="A process is pinning one CPU core at 100% and making the system sluggish."
            steps={[
              'Identify the process: top (press Shift+P to sort by CPU)',
              'Note the PID of the top consumer',
              'Verify: ps aux -p <PID>',
              'Try graceful kill first: kill <PID>',
              'Check if it died: ps -p <PID>',
              'If still running, force kill: kill -9 <PID>',
              'If it is a service: systemctl restart <service>',
            ]}
            commands={['top', 'kill <PID>', 'kill -9 <PID>']}
          />
          <ScenarioCard
            title="Identify and handle zombie processes"
            difficulty="medium"
            problem="ps aux shows many processes in 'Z' state. Need to clean them up."
            steps={[
              'Count zombies: ps aux | awk \'$8 ~ /Z/\' | wc -l',
              'Get parent PIDs: ps aux | awk \'$8 ~ /Z/\' | awk \'{print $3}\'',
              'Signal parent to collect: kill -CHLD <ppid>',
              'If parent is not responding, restart the parent service',
              'If large number of zombies persist, the application has a bug',
              'Check if it is a known issue in the application logs',
            ]}
            commands={['ps aux | awk \'$8 ~ /Z/\'', 'kill -CHLD <parent_pid>']}
          />
          <ScenarioCard
            title="Trace a process that produces no output"
            difficulty="hard"
            problem="An application starts but produces no output or logs. Need to understand what it's doing."
            steps={[
              'Find the PID: ps aux | grep myapp',
              'Attach strace: strace -p <PID>',
              'Watch the system calls — look for ENOENT (file not found) or EACCES (permission denied)',
              'Run with file access tracing: strace -e trace=open,read,write -p <PID>',
              'Check open files: lsof -p <PID>',
              'Check shared library issues: ldd /path/to/binary',
            ]}
            commands={['strace -p <PID>', 'strace -e trace=open,read,write myapp', 'lsof -p <PID>', 'ldd /usr/bin/myapp']}
          />
        </div>
      </div>
    </div>
  )
}
