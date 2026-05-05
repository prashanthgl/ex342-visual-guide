# EX342 Study Guide  
**Red Hat Certified Specialist in Linux Diagnostics and Troubleshooting**

---

## Overview

The EX342 exam tests your ability to analyze, diagnose, and resolve system issues in Red Hat Enterprise Linux environments.

### Key Skills:
- System boot troubleshooting
- Performance analysis
- Networking issue diagnosis
- Storage troubleshooting
- Security issue debugging

---

## 1. Understand and Use Essential Tools

### System Inspection Tools
- top, htop, atop
- ps, pidstat
- uptime, w, who
- free, vmstat
- iostat, iotop

### File & Log Analysis
- journalctl
- /var/log/messages, /var/log/secure
- less, tail -f, grep, awk, sed

### Debugging Tools
- strace (syscall tracing)
- ltrace (library calls)
- ldd (shared library dependencies)

### Package Tools
- rpm -qa, rpm -V
- dnf history
- repoquery

---

## 2. Boot Process Troubleshooting

### Key Concepts
- BIOS/UEFI → GRUB2 → Kernel → initramfs → systemd

### Tools & Commands
- grub2-mkconfig
- grub2-install
- rd.break
- systemctl

### Common Issues
- Broken GRUB config
- Kernel panic
- Missing initramfs
- Incorrect root filesystem

### Practice Scenarios
- Reset root password from boot
- Fix broken /etc/fstab
- Repair GRUB bootloader

---

## 3. System Performance Analysis

### CPU Analysis
- top, htop
- mpstat
- Load average interpretation

### Memory Analysis
- free -m
- vmstat
- sar -r
- Identify memory leaks and swap thrashing

### Disk I/O
- iostat
- iotop
- df -h, du -sh

### Performance Tools
- sar
- tuned-adm
- perf

### Practice Scenarios
- High CPU usage → identify process
- System slow → memory bottleneck
- Disk latency issues

---

## 4. Networking Troubleshooting

### Core Tools
- ip a, ip route
- ss, netstat
- ping, traceroute
- nmcli

### DNS Debugging
- dig
- nslookup
- /etc/resolv.conf

### Firewall Issues
- firewall-cmd
- iptables -L

### Practice Scenarios
- No internet connectivity
- DNS resolution failure
- Service not reachable on port

---

## 5. Storage Troubleshooting

### Disk & Filesystem
- lsblk, blkid
- mount, umount
- /etc/fstab

### LVM
- lvdisplay, vgdisplay, pvdisplay
- lvextend, lvreduce

### Filesystem Repair
- fsck
- xfs_repair

### Practice Scenarios
- Disk not mounting
- Corrupted filesystem
- LVM volume not visible

---

## 6. Security Troubleshooting

### SELinux
- getenforce, setenforce
- sestatus
- ausearch, audit2why, audit2allow

### Permissions
- chmod, chown
- getfacl, setfacl

### Authentication Issues
- /etc/passwd, /etc/shadow
- PAM configs: /etc/pam.d/

### Practice Scenarios
- Service blocked by SELinux
- Permission denied errors
- Login failures

---

## 7. Service Management

### systemd
- systemctl status/start/stop/restart
- systemctl enable/disable
- systemctl list-units

### Logs
- journalctl -xe
- journalctl -u <service>

### Practice Scenarios
- Service not starting
- Dependency failure
- Misconfigured unit file

---

## 8. Process Troubleshooting

### Process Inspection
- ps aux
- top, htop

### Process Control
- kill, killall
- nice, renice

### Debugging
- strace -p <pid>
- Identify hanging and zombie processes

---

## 9. Troubleshooting Methodology (CRITICAL)

### Systematic Approach
1. Identify symptoms
2. Check logs first
3. Narrow down layer (hardware, kernel, service, application)
4. Reproduce issue
5. Fix and verify

### Golden Rules
- Don’t guess → verify with commands
- Logs are your best friend
- Always check recent changes

---

## 10. Hands-On Practice Plan

### Daily Practice
- Break system intentionally:
  - Corrupt fstab
  - Disable network
  - Kill critical service

### Labs to Simulate
- Boot failure recovery
- High CPU troubleshooting
- SELinux blocking service
- Disk full scenario

---
