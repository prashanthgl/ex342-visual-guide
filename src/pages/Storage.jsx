import { Link } from 'react-router-dom'
import CommandCard from '../components/CommandCard'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import SectionTitle from '../components/SectionTitle'
import ScenarioCard from '../components/ScenarioCard'

const diskCmds = [
  { cmd: 'lsblk', description: 'List block devices as tree — shows disks, partitions, LVM' },
  { cmd: 'blkid', description: 'Show UUIDs and filesystem types for all block devices' },
  { cmd: 'fdisk -l', description: 'List partition tables for all disks' },
  { cmd: 'mount | column -t', description: 'Show all mounted filesystems in readable columns' },
  { cmd: 'df -hT', description: 'Disk space per filesystem with type (xfs, ext4, etc.)' },
  { cmd: 'findmnt', description: 'Display mount hierarchy in tree format' },
]

const fstabCmds = [
  { cmd: 'cat /etc/fstab', description: 'View the filesystem table — entries here auto-mount at boot' },
  { cmd: 'mount -a', description: 'Mount everything in /etc/fstab — use to test fstab changes' },
  { cmd: 'systemctl daemon-reload', description: 'Tell systemd to re-read unit files including fstab mounts' },
  { cmd: 'blkid /dev/sdb1', description: 'Get the UUID to use in /etc/fstab entries' },
]

const lvmCmds = [
  { cmd: 'pvdisplay', description: 'Show physical volumes (PVs) and their volume groups' },
  { cmd: 'vgdisplay', description: 'Show volume groups — check free space (VG Free PE)' },
  { cmd: 'lvdisplay', description: 'Show logical volumes with size and mount path' },
  { cmd: 'lvscan', description: 'Scan for LVs — if one shows as "inactive", activate it' },
  { cmd: 'vgchange -ay', description: 'Activate all volume groups (fix inactive LVs)' },
  { cmd: 'lvextend -L +5G /dev/vg0/lv_data', description: 'Extend logical volume by 5GB' },
  { cmd: 'xfs_growfs /data', description: 'Grow XFS filesystem to fill new LV space (online)' },
  { cmd: 'resize2fs /dev/vg0/lv_data', description: 'Grow ext4 filesystem to fill new LV space' },
]

const repairCmds = [
  { cmd: 'fsck -f /dev/sdb1', description: 'Force filesystem check on unmounted partition' },
  { cmd: 'xfs_repair /dev/sdb1', description: 'Repair corrupted XFS filesystem (must be unmounted)' },
  { cmd: 'xfs_check /dev/sdb1', description: 'Check XFS filesystem for inconsistencies (read-only)' },
  { cmd: 'e2fsck -f /dev/sdb1', description: 'Check and repair ext2/ext3/ext4 filesystem' },
]

export default function Storage() {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">← Back to Home</Link>

      <div className="page-header">
        <div className="page-header-top">
          <div className="page-icon" style={{ background: 'rgba(181,123,255,0.1)', fontSize: '26px' }}>💾</div>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>SECTION 05</div>
            <h1>Storage Troubleshooting</h1>
          </div>
        </div>
        <p>
          Storage problems range from simple mount failures to corrupted filesystems and invisible LVM
          volumes. Each requires a different tool but the same methodical approach.
        </p>
        <div className="section-meta">
          <span className="meta-chip">⏱ ~50 min to study</span>
          <span className="meta-chip">🔥 High exam frequency</span>
        </div>
      </div>

      <div className="content-section">
        <SectionTitle>Disk & Filesystem Commands</SectionTitle>
        <div className="command-grid">
          {diskCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
      </div>

      <div className="content-section">
        <SectionTitle>Understanding /etc/fstab</SectionTitle>
        <div className="command-grid">
          {fstabCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="/etc/fstab format explained"
          code={`# /etc/fstab format:
# DEVICE         MOUNTPOINT  FSTYPE  OPTIONS       DUMP  PASS
UUID=abc123...   /data       xfs     defaults      0     2
/dev/sdb1        /backup     ext4    defaults,nofail 0   2
tmpfs            /tmp        tmpfs   defaults      0     0

# Always use UUID not /dev/sdX — device names can change on reboot!
# Get UUID with:
blkid /dev/sdb1

# Test fstab before rebooting (safe check)
mount -a    # if no errors, your fstab is valid`}
        />
        <Callout type="danger" title="nofail option">
          Always add the <code>nofail</code> mount option to non-critical filesystems in
          <code>/etc/fstab</code>. Without it, a missing or unmountable device will drop the
          system into emergency mode on boot.
        </Callout>
      </div>

      <div className="content-section">
        <SectionTitle>LVM Management</SectionTitle>
        <div className="command-grid">
          {lvmCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <CodeBlock
          lang="bash"
          title="Extending an LVM logical volume"
          code={`# 1. Check available space in volume group
vgdisplay | grep "Free PE"

# 2. Extend the logical volume
lvextend -L +5G /dev/vg0/lv_data
# Or use all free space:
lvextend -l +100%FREE /dev/vg0/lv_data

# 3. Extend the filesystem (XFS — online, no unmount needed)
xfs_growfs /data

# 3. Extend the filesystem (ext4)
resize2fs /dev/vg0/lv_data

# Verify
df -h /data`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>Filesystem Repair</SectionTitle>
        <div className="command-grid">
          {repairCmds.map(t => <CommandCard key={t.cmd} {...t} />)}
        </div>
        <Callout type="warning" title="Unmount before repair">
          NEVER run <code>fsck</code> or <code>xfs_repair</code> on a mounted filesystem — it
          will corrupt it further. If repairing the root filesystem, boot into rescue/emergency
          mode first.
        </Callout>
        <CodeBlock
          lang="bash"
          title="Emergency filesystem repair workflow"
          code={`# 1. Unmount the filesystem (if not root)
umount /data

# 2. Check filesystem type
blkid /dev/sdb1

# 3a. XFS repair
xfs_repair /dev/sdb1

# 3b. ext4 repair
e2fsck -f /dev/sdb1

# 4. Remount
mount /data

# For root filesystem repair — boot into rescue mode:
# At boot, interrupt GRUB and add: systemd.unit=rescue.target
# Then: fsck -f /dev/sda1`}
        />
      </div>

      <div className="content-section">
        <SectionTitle>Practice Scenarios</SectionTitle>
        <div className="scenario-list">
          <ScenarioCard
            title="Disk not mounting at boot"
            difficulty="medium"
            problem="System boots into emergency mode. An entry in /etc/fstab points to a disk that isn't available."
            steps={[
              'At emergency prompt, read the error message carefully',
              'Remount root as read-write: mount -o remount,rw /',
              'Open /etc/fstab: vi /etc/fstab',
              'Find the problematic entry and add "nofail" to options',
              'OR comment out the broken entry with # at the start of line',
              'Test: mount -a (no output = success)',
              'Reboot: systemctl reboot',
            ]}
            commands={['mount -o remount,rw /', 'vi /etc/fstab', 'mount -a']}
          />
          <ScenarioCard
            title="Corrupted filesystem"
            difficulty="hard"
            problem="Mount fails with 'structure needs cleaning' or XFS shows journal errors."
            steps={[
              'Unmount the filesystem: umount /data',
              'Check filesystem type: blkid /dev/sdb1',
              'For XFS: xfs_repair /dev/sdb1',
              'For ext4: e2fsck -f /dev/sdb1',
              'Remount and verify: mount /data && df -h /data',
              'Check filesystem health: xfs_info /data (XFS) or tune2fs -l /dev/sdb1 (ext4)',
            ]}
            commands={['umount /data', 'xfs_repair /dev/sdb1', 'mount /data', 'df -h /data']}
          />
          <ScenarioCard
            title="LVM volume not visible"
            difficulty="hard"
            problem="A logical volume exists in the config but isn't showing up as a block device."
            steps={[
              'Scan for volumes: lvscan',
              'If volume shows as "inactive": vgchange -ay',
              'List volumes: lvdisplay',
              'If volume group is missing: pvscan (scan for physical volumes)',
              'Check for missing PVs: pvs',
              'If needed, restore VG: vgcfgrestore <vgname>',
            ]}
            commands={['lvscan', 'vgchange -ay', 'pvscan', 'lvdisplay']}
          />
        </div>
      </div>
    </div>
  )
}
