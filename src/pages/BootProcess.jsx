import { Link } from 'react-router-dom'
import CommandCard from '../components/CommandCard'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import SectionTitle from '../components/SectionTitle'
import ScenarioCard from '../components/ScenarioCard'

const bootCmds = [
  { cmd: 'grub2-mkconfig -o /boot/grub2/grub.cfg', description: 'Regenerate GRUB config from /etc/grub.d/ and /etc/default/grub' },
  { cmd: 'grub2-install /dev/sda', description: 'Install GRUB2 bootloader to the MBR of /dev/sda' },
  { cmd: 'dracut --force', description: 'Regenerate the initramfs image for the running kernel' },
  { cmd: 'systemctl get-default', description: 'Show the default systemd target (e.g. multi-user.target)' },
  { cmd: 'systemctl set-default graphical.target', description: 'Change the default boot target' },
  { cmd: 'systemctl isolate rescue.target', description: 'Switch to rescue mode without rebooting' },
  { cmd: 'systemctl list-units --failed', description: 'Show all units that failed to start' },
]

export default function BootProcess() {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div className="page-header">
        <div className="page-header-top">
          <div className="page-icon" style={{ background: 'rgba(255,140,66,0.1)', fontSize: '26px' }}>🔄</div>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>SECTION 02</div>
            <h1>Boot Process Troubleshooting</h1>
          </div>
        </div>
        <p>
          A system that won't boot is one of the most stressful exam scenarios. Master the boot
          sequence and you'll calmly fix these problems while others panic.
        </p>
        <div className="section-meta">
          <span className="meta-chip">⏱ ~60 min to study</span>
          <span className="meta-chip">🔥 High exam frequency</span>
        </div>
      </div>

      {/* Boot Flow */}
      <div className="content-section">
        <SectionTitle>The Linux Boot Sequence</SectionTitle>
        <div className="flow-diagram">
          {['BIOS/UEFI', 'GRUB2', 'Kernel', 'initramfs', 'systemd', 'Login'].map((step, i, arr) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center' }}>
              <div className="flow-node">
                <div className="node-num">0{i + 1}</div>
                <div className="node-text">{step}</div>
              </div>
              {i < arr.length - 1 && <span className="flow-arrow">→</span>}
            </div>
          ))}
        </div>
        <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { stage: 'BIOS/UEFI', note: 'Firmware initializes hardware, finds bootable device via boot order' },
            { stage: 'GRUB2', note: 'Bootloader loads kernel + initramfs into RAM, passes kernel parameters' },
            { stage: 'Kernel', note: 'Linux kernel initializes drivers, mounts initramfs as temporary root' },
            { stage: 'initramfs', note: 'Temporary root filesystem; finds and mounts the real root partition' },
            { stage: 'systemd', note: 'PID 1 starts, activates target units, mounts filesystems from /etc/fstab' },
          ].map(({ stage, note }) => (
            <div key={stage} style={{
              display: 'flex', gap: '12px', background: 'var(--bg-card)',
              border: '1px solid var(--border)', borderRadius: '8px', padding: '12px 16px'
            }}>
              <code style={{ minWidth: '90px', color: 'var(--accent-orange)', fontWeight: '600' }}>{stage}</code>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{note}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tools */}
      <div className="content-section">
        <SectionTitle>Boot Repair Commands</SectionTitle>
        <div className="command-grid">
          {bootCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
      </div>

      {/* rd.break technique */}
      <div className="content-section">
        <SectionTitle>The rd.break Technique — Root Password Reset</SectionTitle>
        <Callout type="danger" title="Exam critical skill">
          Resetting the root password from GRUB is a classic exam task. Know these steps by heart.
        </Callout>
        <div className="steps-list">
          {[
            { h: 'Reboot and interrupt GRUB', p: 'At the GRUB menu, press e to edit the default boot entry.' },
            { h: 'Edit the kernel line', p: 'Find the line starting with "linux". At the end of that line, add: rd.break enforcing=0' },
            { h: 'Boot into emergency shell', p: 'Press Ctrl+X to boot. You will land in an initramfs shell with the real root unmounted.' },
            { h: 'Remount root read-write', p: 'Run: mount -o remount,rw /sysroot — this makes the real root writable.' },
            { h: 'chroot into the real system', p: 'Run: chroot /sysroot — now you are inside the actual OS.' },
            { h: 'Change the root password', p: 'Run: passwd root — enter and confirm the new password.' },
            { h: 'Touch autorelabel and exit', p: 'Run: touch /.autorelabel — this forces SELinux to relabel on next boot. Then exit twice and reboot.' },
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
        <CodeBlock
          lang="bash"
          title="Commands inside rd.break shell"
          code={`# After entering initramfs shell:
mount -o remount,rw /sysroot
chroot /sysroot
passwd root
touch /.autorelabel
exit
exit`}
        />
      </div>

      {/* Common Issues */}
      <div className="content-section">
        <SectionTitle>Common Boot Failures</SectionTitle>
        <div className="tool-table-wrap">
          <table className="tool-table">
            <thead>
              <tr><th>Failure</th><th>Symptom</th><th>Fix</th></tr>
            </thead>
            <tbody>
              {[
                ['Broken GRUB config', 'GRUB error / drops to GRUB shell', 'grub2-mkconfig + grub2-install'],
                ['Bad /etc/fstab entry', 'Emergency mode at boot — "Failed to mount..."', 'Mount root r/w, edit /etc/fstab, fix UUID'],
                ['Missing initramfs', 'Kernel panic: "VFS: Unable to mount root fs"', 'Boot older kernel, run dracut --force'],
                ['Wrong default target', 'System starts in wrong mode (no GUI/no network)', 'systemctl set-default multi-user.target'],
                ['Kernel panic', '"Kernel panic - not syncing" on screen', 'Boot previous kernel from GRUB menu'],
              ].map(([fail, sym, fix]) => (
                <tr key={fail}>
                  <td style={{ color: '#ff6666', fontWeight: '600' }}>{fail}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '12.5px' }}>{sym}</td>
                  <td><span className="tool-cmd">{fix}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Practice Scenarios */}
      <div className="content-section">
        <SectionTitle>Practice Scenarios</SectionTitle>
        <div className="scenario-list">
          <ScenarioCard
            title="Reset root password from boot"
            difficulty="medium"
            problem="You have a system where the root password is unknown. Restore access without reinstalling."
            steps={[
              'Reboot and press e at the GRUB menu to edit',
              'Add rd.break enforcing=0 to the linux kernel line',
              'Press Ctrl+X to boot',
              'Run: mount -o remount,rw /sysroot',
              'Run: chroot /sysroot',
              'Run: passwd root',
              'Run: touch /.autorelabel && exit && exit',
              'System reboots and relabels SELinux contexts',
            ]}
            commands={['mount -o remount,rw /sysroot', 'chroot /sysroot', 'passwd root', 'touch /.autorelabel']}
          />
          <ScenarioCard
            title="Fix a broken /etc/fstab"
            difficulty="hard"
            problem="The system drops to emergency mode because /etc/fstab has a typo causing a mount failure."
            steps={[
              'At emergency prompt, read the error: "Failed to mount /data"',
              'Remount root as read-write: mount -o remount,rw /',
              'Open fstab: vi /etc/fstab',
              'Fix the UUID or mount point typo',
              'Verify with: mount -a (should return no errors)',
              'Type: systemctl reboot',
            ]}
            commands={['mount -o remount,rw /', 'vi /etc/fstab', 'mount -a', 'systemctl daemon-reload']}
          />
          <ScenarioCard
            title="Repair GRUB bootloader"
            difficulty="hard"
            problem="The GRUB bootloader is missing or corrupted. The system shows a grub> prompt or blank screen."
            steps={[
              'Boot from RHEL installation media, choose Rescue mode',
              'Select option 1 to mount the system under /mnt/sysimage',
              'chroot /mnt/sysimage',
              'Reinstall GRUB: grub2-install /dev/sda',
              'Regenerate config: grub2-mkconfig -o /boot/grub2/grub.cfg',
              'Exit chroot and reboot',
            ]}
            commands={['chroot /mnt/sysimage', 'grub2-install /dev/sda', 'grub2-mkconfig -o /boot/grub2/grub.cfg']}
          />
        </div>
      </div>
    </div>
  )
}
