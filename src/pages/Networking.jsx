import { Link } from 'react-router-dom'
import CommandCard from '../components/CommandCard'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import SectionTitle from '../components/SectionTitle'
import ScenarioCard from '../components/ScenarioCard'

const coreCmds = [
  { cmd: 'ip a', description: 'Show all network interfaces and their IP addresses' },
  { cmd: 'ip route show', description: 'Display routing table — check default gateway' },
  { cmd: 'ip link set eth0 up', description: 'Bring a network interface up' },
  { cmd: 'ss -tulnp', description: 'Show listening TCP/UDP ports with process names' },
  { cmd: 'netstat -tulnp', description: 'Legacy equivalent of ss (may not be installed)' },
  { cmd: 'ping -c 4 8.8.8.8', description: 'Test basic connectivity to Google DNS' },
  { cmd: 'traceroute 8.8.8.8', description: 'Trace each router hop to destination' },
  { cmd: 'curl -I https://example.com', description: 'Test HTTP connectivity and see response headers' },
]

const nmcliCmds = [
  { cmd: 'nmcli general status', description: 'Show NetworkManager status and connectivity' },
  { cmd: 'nmcli device status', description: 'List all network devices and their states' },
  { cmd: 'nmcli connection show', description: 'List all network connection profiles' },
  { cmd: 'nmcli connection up <name>', description: 'Activate a network connection profile' },
  { cmd: 'nmcli connection modify <name> ipv4.dns "8.8.8.8"', description: 'Set DNS for a connection' },
  { cmd: 'nmcli connection reload', description: 'Reload all connection profiles from disk' },
]

const dnsCmds = [
  { cmd: 'dig google.com', description: 'DNS lookup with full response details' },
  { cmd: 'dig @8.8.8.8 google.com', description: 'Query specific DNS server (bypass /etc/resolv.conf)' },
  { cmd: 'nslookup google.com', description: 'Simple DNS lookup tool' },
  { cmd: 'cat /etc/resolv.conf', description: 'View configured DNS servers and search domain' },
  { cmd: 'resolvectl status', description: 'Show systemd-resolved DNS configuration per interface' },
  { cmd: 'hostnamectl', description: 'Show and set system hostname' },
]

const firewallCmds = [
  { cmd: 'firewall-cmd --state', description: 'Check if firewalld is running' },
  { cmd: 'firewall-cmd --list-all', description: 'Show all rules in the active zone' },
  { cmd: 'firewall-cmd --add-port=80/tcp --permanent', description: 'Permanently allow TCP port 80' },
  { cmd: 'firewall-cmd --reload', description: 'Apply permanent rules to runtime' },
  { cmd: 'firewall-cmd --add-service=http --permanent', description: 'Allow http service by name' },
  { cmd: 'iptables -L -n -v', description: 'List iptables rules with packet counts (legacy)' },
]

export default function Networking() {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div className="page-header">
        <div className="page-header-top">
          <div className="page-icon" style={{ background: 'rgba(61,214,140,0.1)', fontSize: '26px' }}>🌐</div>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>SECTION 04</div>
            <h1>Networking Troubleshooting</h1>
          </div>
        </div>
        <p>
          Network issues follow a predictable pattern: physical layer → IP layer → DNS → firewall → application.
          Work through each layer systematically before jumping to conclusions.
        </p>
        <div className="section-meta">
          <span className="meta-chip">⏱ ~45 min to study</span>
          <span className="meta-chip">📌 Common exam scenario</span>
        </div>
      </div>

      <Callout type="info" title="OSI Layer Approach">
        Always troubleshoot bottom-up: Can you ping the gateway? (Layer 3) → Can you resolve DNS?
        (Layer 7 DNS) → Is the port open? (Layer 4) → Is the firewall blocking? → Is the service
        listening?
      </Callout>

      <div className="content-section">
        <SectionTitle>Core Connectivity Tools</SectionTitle>
        <div className="command-grid">
          {coreCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Systematic connectivity check"
          code={`# 1. Check if interface has an IP
ip a show eth0

# 2. Check routing table — is there a default gateway?
ip route show
# Look for: default via 192.168.1.1 dev eth0

# 3. Can you reach the gateway?
ping -c 2 192.168.1.1

# 4. Can you reach internet IP (bypasses DNS)?
ping -c 2 8.8.8.8

# 5. Is the hostname resolvable?
dig google.com

# 6. Is the target service port reachable?
nc -zv 192.168.1.100 80      # test port 80
ss -tulnp | grep :80          # is port 80 listening?`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>NetworkManager (nmcli)</SectionTitle>
        <div className="command-grid">
          {nmcliCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Restoring network connectivity via nmcli"
          code={`# Check status
nmcli general status
nmcli device status

# Find the connection name
nmcli connection show

# Bring up a downed connection
nmcli connection up "System eth0"

# If IP is wrong, reconfigure
nmcli connection modify "System eth0" \\
  ipv4.method manual \\
  ipv4.addresses "192.168.1.100/24" \\
  ipv4.gateway "192.168.1.1" \\
  ipv4.dns "8.8.8.8"

nmcli connection up "System eth0"`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>DNS Debugging</SectionTitle>
        <div className="command-grid">
          {dnsCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <Callout type="warning" title="DNS vs connectivity">
          If <code>ping 8.8.8.8</code> works but <code>ping google.com</code> fails, it is a DNS
          problem, not a network problem. Check <code>/etc/resolv.conf</code> first, then
          <code>resolvectl status</code>.
        </Callout>
        <CodeBlock
          lang="bash"
          title="Fixing DNS resolution"
          code={`# Check current DNS config
cat /etc/resolv.conf
resolvectl status

# Test with a known-good DNS server
dig @8.8.8.8 redhat.com

# If resolution works with 8.8.8.8 but not default DNS:
# Fix via nmcli
nmcli connection modify "System eth0" ipv4.dns "8.8.8.8 1.1.1.1"
nmcli connection up "System eth0"

# Check /etc/hosts for overrides
cat /etc/hosts`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>Firewall Troubleshooting</SectionTitle>
        <div className="command-grid">
          {firewallCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Open a port blocked by firewalld"
          code={`# Check if service is running
systemctl status firewalld

# See what's currently allowed
firewall-cmd --list-all

# Allow HTTP port
firewall-cmd --permanent --add-port=80/tcp
firewall-cmd --permanent --add-port=443/tcp

# Or by service name (easier to remember)
firewall-cmd --permanent --add-service=http
firewall-cmd --permanent --add-service=https

# Apply changes
firewall-cmd --reload

# Verify
firewall-cmd --list-all`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>Practice Scenarios</SectionTitle>
        <div className="scenario-list">
          <ScenarioCard
            title="No internet connectivity"
            difficulty="easy"
            problem="Server can't reach the internet. Other machines on the same network work fine."
            steps={[
              'ip a — check if interface has an IP address',
              'ip route show — check for default gateway',
              'ping 192.168.1.1 — test gateway reachability',
              'ping 8.8.8.8 — test internet connectivity',
              'If no IP: nmcli device status, then nmcli connection up <name>',
              'If no default route: ip route add default via 192.168.1.1',
            ]}
            commands={['ip a', 'ip route show', 'ping -c 2 8.8.8.8', 'nmcli connection up "System eth0"']}
          />
          <ScenarioCard
            title="DNS resolution failure"
            difficulty="easy"
            problem="ping 8.8.8.8 works but ping google.com fails. DNS is broken."
            steps={[
              'Confirm: ping 8.8.8.8 works → network layer is fine',
              'Confirm: ping google.com fails → DNS issue',
              'Check: cat /etc/resolv.conf',
              'Test with external DNS: dig @8.8.8.8 google.com',
              'Fix via nmcli: nmcli connection modify <name> ipv4.dns "8.8.8.8"',
              'Bring connection back up: nmcli connection up <name>',
            ]}
            commands={['dig @8.8.8.8 google.com', 'cat /etc/resolv.conf', 'nmcli connection modify "eth0" ipv4.dns "8.8.8.8"']}
          />
          <ScenarioCard
            title="Service not reachable on port"
            difficulty="medium"
            problem="Apache is running but external clients can't reach port 80."
            steps={[
              'Verify Apache is running: systemctl status httpd',
              'Check if it is listening: ss -tulnp | grep :80',
              'Test locally: curl http://localhost',
              'Check firewall: firewall-cmd --list-all',
              'If port 80 not in allowed list: firewall-cmd --permanent --add-service=http',
              'Reload firewall: firewall-cmd --reload',
              'Test remotely again',
            ]}
            commands={['systemctl status httpd', 'ss -tulnp | grep :80', 'firewall-cmd --list-all', 'firewall-cmd --permanent --add-service=http', 'firewall-cmd --reload']}
          />
        </div>
      </div>
    </div>
  )
}
