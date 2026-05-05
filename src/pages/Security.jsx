import { Link } from 'react-router-dom'
import CommandCard from '../components/CommandCard'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import SectionTitle from '../components/SectionTitle'
import ScenarioCard from '../components/ScenarioCard'

const selinuxCmds = [
  { cmd: 'getenforce', description: 'Show SELinux mode: Enforcing, Permissive, or Disabled' },
  { cmd: 'setenforce 1', description: 'Switch to Enforcing mode (use 0 for Permissive)' },
  { cmd: 'sestatus', description: 'Full SELinux status: mode, policy, loaded modules' },
  { cmd: 'ausearch -m avc -ts recent', description: 'Search audit log for recent AVC (SELinux denial) events' },
  { cmd: 'audit2why < /var/log/audit/audit.log', description: 'Explain why SELinux denied an operation' },
  { cmd: 'audit2allow -a', description: 'Generate allow rules from recent denials (use carefully!)' },
  { cmd: 'restorecon -Rv /var/www/html', description: 'Restore default SELinux file contexts recursively' },
  { cmd: 'chcon -t httpd_sys_content_t /srv/web/', description: 'Change SELinux context on a file/directory' },
  { cmd: 'semanage fcontext -a -t httpd_sys_content_t "/data(/.*)?"', description: 'Make context change persistent across relabeling' },
]

const permCmds = [
  { cmd: 'ls -la /etc/shadow', description: 'Check file permissions and ownership' },
  { cmd: 'chmod 640 /etc/secret', description: 'Set permissions: owner=rw, group=r, others=none' },
  { cmd: 'chown root:apache /var/www/html', description: 'Change owner to root, group to apache' },
  { cmd: 'getfacl /srv/shared', description: 'View extended ACL permissions on a file/directory' },
  { cmd: 'setfacl -m u:john:rw /srv/shared', description: 'Grant user john read+write via ACL' },
  { cmd: 'setfacl -m d:g:team:rx /srv/shared', description: 'Set default ACL for new files in directory' },
]

const authCmds = [
  { cmd: 'cat /etc/passwd | grep <user>', description: 'View user account entry (UID, GID, home, shell)' },
  { cmd: 'cat /etc/shadow | grep <user>', description: 'View password hash and expiry (root only)' },
  { cmd: 'passwd -l <user>', description: 'Lock a user account' },
  { cmd: 'passwd -u <user>', description: 'Unlock a user account' },
  { cmd: 'chage -l <user>', description: 'Show password aging information for a user' },
  { cmd: 'faillock --user <user>', description: 'Show and reset failed login counter (PAM)' },
]

export default function Security() {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div className="page-header">
        <div className="page-header-top">
          <div className="page-icon" style={{ background: 'rgba(255,209,102,0.1)', fontSize: '26px' }}>🔒</div>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>SECTION 06</div>
            <h1>Security Troubleshooting</h1>
          </div>
        </div>
        <p>
          Most "permission denied" and service failures on RHEL are caused by SELinux. Don't
          disable SELinux — that gets you zero marks. Learn to read denials and fix them properly.
        </p>
        <div className="section-meta">
          <span className="meta-chip">⏱ ~55 min to study</span>
          <span className="meta-chip">🚨 Critical exam skill</span>
        </div>
      </div>

      <Callout type="danger" title="Never disable SELinux in the exam!">
        Setting <code>SELINUX=disabled</code> in <code>/etc/selinux/config</code> will cause you
        to fail the entire exam. Always fix the root cause. Permissive mode is acceptable for
        debugging only — switch back to Enforcing when done.
      </Callout>

      <div className="content-section">
        <SectionTitle>SELinux Troubleshooting</SectionTitle>
        <div className="command-grid">
          {selinuxCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="SELinux denial → fix workflow"
          code={`# 1. Check current status
getenforce
sestatus

# 2. Test theory: temporarily go permissive
setenforce 0
# Try the failing action again — if it works, it's SELinux

# 3. Read the denial
ausearch -m avc -ts recent | audit2why

# 4. If it's a wrong context (e.g., file served from wrong dir):
restorecon -Rv /srv/myapp

# 5. If context is correct but policy needs updating:
ausearch -m avc -ts recent | audit2allow -M mymodule
semodule -i mymodule.pp

# 6. For persistent context on custom directory:
semanage fcontext -a -t httpd_sys_content_t "/srv/web(/.*)?"
restorecon -Rv /srv/web

# 7. Switch back to Enforcing!
setenforce 1`}
        />
        <Callout type="info" title="The most common SELinux fix">
          80% of SELinux issues on the exam are solved by running
          <code>restorecon -Rv &lt;path&gt;</code> because a file was moved (not copied) into
          a directory, losing its context. Copy preserves context; move does not.
        </Callout>
      </div>

      <div className="content-section">
        <SectionTitle>Permissions & ACLs</SectionTitle>
        <div className="command-grid">
          {permCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Reading and fixing permissions"
          code={`# Permission bits: rwxrwxrwx = owner/group/others
# 4=read(r), 2=write(w), 1=execute(x)

# Example: web content should be: owner rw, group r, others r
chmod 644 /var/www/html/index.html
chown apache:apache /var/www/html/index.html

# Check ACLs on a file
getfacl /srv/shared
# If ACL column shows '+' in ls -la, ACLs are set

# Add ACL for specific user
setfacl -m u:developer:rw /srv/project
setfacl -m g:webteam:rx /srv/webroot

# Set default ACL (inherited by new files)
setfacl -m d:u:developer:rw /srv/project

# Remove all ACLs
setfacl -b /srv/project`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>Authentication Issues</SectionTitle>
        <div className="command-grid">
          {authCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Diagnosing login failures"
          code={`# Check secure log for login failures
grep "Failed password" /var/log/secure
grep "authentication failure" /var/log/secure

# Check if account is locked
passwd -S <username>
# Status: L = locked, P = has password, NP = no password

# Check PAM lockout (faillock)
faillock --user john

# Reset lockout counter
faillock --user john --reset

# Check password expiry
chage -l john

# Unlock account
passwd -u john

# Check /etc/shadow for locked account (! or * prefix)
grep john /etc/shadow
# '!john' or '*' in hash field = account disabled`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>Practice Scenarios</SectionTitle>
        <div className="scenario-list">
          <ScenarioCard
            title="Service blocked by SELinux"
            difficulty="hard"
            problem="nginx is configured to serve from /srv/web but returns 403 Forbidden. nginx is running."
            steps={[
              'Check if SELinux is enforcing: getenforce',
              'Try in permissive mode: setenforce 0, then test again',
              'If it works in permissive → SELinux is the issue',
              'Check audit log: ausearch -m avc -ts recent | audit2why',
              'Output will say: "requires httpd_sys_content_t on the directory"',
              'Apply correct context: semanage fcontext -a -t httpd_sys_content_t "/srv/web(/.*)?"',
              'Relabel: restorecon -Rv /srv/web',
              'Return to enforcing: setenforce 1',
              'Test again — it should work now',
            ]}
            commands={['getenforce', 'ausearch -m avc -ts recent', 'semanage fcontext -a -t httpd_sys_content_t "/srv/web(/.*)?"', 'restorecon -Rv /srv/web', 'setenforce 1']}
          />
          <ScenarioCard
            title="Permission denied errors"
            difficulty="easy"
            problem="A service account (apache) can't read files in /data/uploads even though it owns the directory."
            steps={[
              'Check permissions: ls -la /data/uploads',
              'Check if SELinux might be causing it (check getenforce first)',
              'If permissions look right, check ACLs: getfacl /data/uploads',
              'If the directory has 700 permissions, change to 750: chmod 750 /data/uploads',
              'Ensure apache is in the right group: groups apache',
              'Fix ownership: chown -R apache:apache /data/uploads',
            ]}
            commands={['ls -la /data/uploads', 'getfacl /data/uploads', 'chmod 750 /data/uploads', 'chown -R apache:apache /data/uploads']}
          />
          <ScenarioCard
            title="Login failures — account locked"
            difficulty="easy"
            problem="User 'alice' can't log in. Password is correct but authentication keeps failing."
            steps={[
              'Check secure log: grep alice /var/log/secure',
              'Look for "account locked" or "failed password" messages',
              'Check account status: passwd -S alice',
              'If "L" → account is locked. Unlock: passwd -u alice',
              'Check PAM lockout: faillock --user alice',
              'Reset if locked: faillock --user alice --reset',
              'Check password expiry: chage -l alice',
            ]}
            commands={['passwd -S alice', 'faillock --user alice', 'faillock --user alice --reset', 'passwd -u alice']}
          />
        </div>
      </div>
    </div>
  )
}
