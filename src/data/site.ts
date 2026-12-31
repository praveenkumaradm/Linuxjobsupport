export const SITE = {
  name: 'LinuxJobSupport',
  tagline: '1-on-1 Linux, Cloud & DevOps Job Support',
  url: 'https://linuxjobsupport.com',
  email: 'support@linuxjobsupport.com',
  locale: 'en_US',
  ogImage: '/og-image.jpg',
  copyrightYear: 2026,
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'Quick Fixes', href: '/#quick-fixes' },
  { label: 'Plans', href: '/#plans' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact/' },
];

export interface TriageOption {
  label: string;
  contactValue: string;
}

export const TRIAGE_STACKS: TriageOption[] = [
  { label: 'RHEL/Ubuntu', contactValue: 'RHEL / CentOS / Rocky / AlmaLinux' },
  { label: 'AWS', contactValue: 'AWS Infrastructure (EC2 / IAM / VPC / EBS)' },
  { label: 'Docker/K8s', contactValue: 'Docker / Kubernetes / EKS / OpenShift' },
  { label: 'Bash/Ansible', contactValue: 'Bash / Shell Scripting & Automation' },
  { label: 'Nginx/DB', contactValue: 'Web Servers (Nginx / Apache / HAProxy)' },
];

export const TRIAGE_URGENCIES: { label: string; shiftValue: string; planValue: string; note: string }[] = [
  {
    label: 'Urgent Live Ticket',
    shiftValue: 'Immediate / Urgent P1 Triage',
    planValue: 'hourly',
    note: 'Connect as soon as the next slot opens',
  },
  {
    label: 'Scheduled Task',
    shiftValue: 'IST Day Shift (9 AM – 6 PM IST)',
    planValue: 'weekly',
    note: 'Plan ahead for releases or migrations',
  },
  {
    label: 'Monthly Support',
    shiftValue: 'UK / Europe Shift (GMT / CET)',
    planValue: 'monthly',
    note: 'Ongoing daily shift-aligned guidance',
  },
];

export const TRUST_STRIP: { label: string; sub: string; icon: 'lock' | 'shield' | 'monitor' | 'clock' }[] = [
  { label: '100% Confidential', sub: 'NDA ready on request', icon: 'lock' },
  { label: 'Zero Credential Storage', sub: 'You stay logged in', icon: 'shield' },
  { label: 'Screen-Share Mentoring', sub: 'Zoom, Teams & AnyDesk', icon: 'monitor' },
  { label: '15-Min Response', sub: 'During active shift windows', icon: 'clock' },
];

export interface QuickFixCard {
  id: string;
  badge: string;
  title: string;
  command: string;
  explanation: string;
  whatsappTopic: string;
}

export const QUICK_FIXES: QuickFixCard[] = [
  {
    id: 'disk-full-lsof',
    badge: 'Storage · lsof +L1',
    title: 'Disk 100% Full / Deleted Open Files',
    command: "sudo lsof +L1 | awk '{print $1, $2, $7, $9}' | column -t",
    explanation: 'Spot deleted log files still held open by running processes consuming hidden disk space.',
    whatsappTopic: 'Disk 100% Full / Deleted Open Files (lsof +L1)',
  },
  {
    id: 'high-load-memory',
    badge: 'Performance · ps aux',
    title: 'High Load & Runaway Process',
    command: 'ps aux --sort=-%mem | head -n 12',
    explanation: 'Surface the top memory-hungry PIDs immediately before OOM killer terminates critical services.',
    whatsappTopic: 'High Load & Runaway Process (ps aux --sort=-%mem)',
  },
  {
    id: 'systemd-crash-triage',
    badge: 'systemd · journalctl',
    title: 'Systemd Service Crash Triage',
    command: 'sudo journalctl -xeu nginx.service -n 50 --no-pager',
    explanation: 'Pull the exact last 50 unit log entries and exit status codes after a failed start or reload.',
    whatsappTopic: 'Systemd Service Crash Triage (journalctl -xeu)',
  },
  {
    id: 'k8s-crashloop',
    badge: 'Kubernetes · kubectl',
    title: 'Kubernetes CrashLoopBackOff Logs',
    command: 'kubectl logs -n prod <pod-name> --previous --tail=80',
    explanation: 'Read logs from the terminated container instance that crashed right before the restart loop.',
    whatsappTopic: 'Kubernetes CrashLoopBackOff Logs (kubectl logs --previous)',
  },
  {
    id: 'nginx-502-upstream',
    badge: 'Networking · ss -tulpn',
    title: 'Nginx 502 Upstream Check',
    command: "sudo ss -tulpn | grep -E ':(80|443|8080)' && sudo nginx -t",
    explanation: 'Verify your backend socket is actually listening on the expected port and validate Nginx syntax.',
    whatsappTopic: 'Nginx 502 Upstream Check (ss -tulpn)',
  },
  {
    id: 'aws-ec2-ssh',
    badge: 'AWS · EC2 SSH',
    title: 'AWS EC2 SSH Permission / Network Check',
    command: 'chmod 400 key.pem && ssh -vvv -o ConnectTimeout=8 -i key.pem ec2-user@<IP>',
    explanation: 'Separate key permission errors from VPC route table, NACL, or security group timeouts in seconds.',
    whatsappTopic: 'AWS EC2 SSH Permission or Network Timeout',
  },
];

export interface ExpertiseArea {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  detailedDescription: string;
  tags: string[];
  icon: 'server' | 'terminal' | 'cloud' | 'containers' | 'network' | 'shield';
  bentoSpan: string;
  metricTag: string;
  scenarios: string[];
  tools: string[];
  sampleCommand: string;
  outcome: string;
}

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: 'linux-administration',
    title: 'RHEL / CentOS / Ubuntu Administration',
    shortTitle: 'Linux Administration',
    summary: 'LVM, SELinux, systemd, patching, kernel tuning, and emergency boot recovery across enterprise distributions.',
    detailedDescription:
      'Hands-on guidance for day-to-day administration, change windows, and unexpected OS-level outages across Red Hat Enterprise Linux, Rocky Linux, AlmaLinux, CentOS, Ubuntu LTS, Debian, and Amazon Linux.',
    tags: ['LVM', 'SELinux', 'systemd', 'Patching', 'Kernel Tuning', 'Boot Recovery'],
    icon: 'server',
    bentoSpan: 'lg:col-span-7',
    metricTag: 'RHEL 7/8/9 · Ubuntu LTS',
    scenarios: [
      'Extending live LVM partitions and resolving XFS/ext4 filesystem corruption without losing production data',
      'Troubleshooting dracut, GRUB2, initramfs, and emergency mode boot failures after patching',
      'Writing precise SELinux policies and resolving AVC denials instead of disabling enforcing mode',
      'Diagnosing runaway load averages, memory pressure, zombie processes, and kernel panic vmcores',
      'Managing systemd unit dependencies, journald retention, and safe dnf/apt patch rollbacks',
    ],
    tools: ['RHEL 7/8/9', 'Ubuntu 20.04/22.04/24.04', 'Rocky / AlmaLinux', 'systemd', 'LVM2', 'SELinux', 'AppArmor', 'sysctl'],
    sampleCommand: 'journalctl -p err -b -1 --no-pager | tail -n 25',
    outcome: 'Root cause isolated and production host cleanly recovered with documented rollback steps.',
  },
  {
    id: 'shell-scripting-automation',
    title: 'Shell Scripting & Automation',
    shortTitle: 'Scripting & Automation',
    summary: 'Bash, Cron, AWK/SED, log rotation, and reliable backup automation built for maintainability.',
    detailedDescription:
      'Turn repetitive manual tasks and fragile cron jobs into idempotent, well-logged automation scripts. We also walk through Ansible playbooks and CI runner scripts when teams need multi-host consistency.',
    tags: ['Bash', 'Cron', 'AWK / SED', 'Ansible', 'Backups'],
    icon: 'terminal',
    bentoSpan: 'lg:col-span-5',
    metricTag: 'Idempotent Scripts',
    scenarios: [
      'Debugging failing cron jobs caused by missing PATH, quoting bugs, or lockfile overlaps',
      'Parsing multi-gigabyte access and application logs using AWK, SED, grep, and jq pipelines',
      'Hardening backup scripts with exit codes, checksum validation, retention pruning, and alerting',
      'Converting manual runbooks into idempotent Bash scripts or modular Ansible playbooks',
      'Configuring logrotate rules so disk usage stays bounded without dropping active file descriptors',
    ],
    tools: ['Bash 5', 'Cron / systemd timers', 'AWK & SED', 'jq', 'rsync', 'logrotate', 'Ansible', 'Python basics'],
    sampleCommand: "awk '$9 ~ /^5/ {print $7}' access.log | sort | uniq -c | sort -rn | head",
    outcome: 'Error-checked, auditable scripts ready for peer review and scheduled production execution.',
  },
  {
    id: 'aws-cloud-linux',
    title: 'AWS & Cloud Linux Infrastructure',
    shortTitle: 'AWS & Cloud Linux',
    summary: 'EC2, IAM, VPC, S3, EBS, Auto Scaling, and CloudWatch setup, debugging, and cost-safe sizing.',
    detailedDescription:
      'Practical troubleshooting for cloud-hosted Linux workloads. Whether an instance fails status checks, a security group blocks traffic, or Terraform state drifts, we trace the issue layer by layer in real time.',
    tags: ['EC2', 'IAM', 'VPC', 'S3', 'EBS', 'CloudWatch'],
    icon: 'cloud',
    bentoSpan: 'lg:col-span-5',
    metricTag: 'AWS · Terraform',
    scenarios: [
      'Resolving EC2 SSH timeouts across VPC route tables, NACLs, security groups, and SSM Session Manager',
      'Expanding EBS volumes online, troubleshooting IOPS throttling, and fixing AMI launch failures',
      'Debugging least-privilege IAM policies, instance profiles, and cross-account S3 access denials',
      'Fixing Auto Scaling launch template user-data bugs and ELB/ALB unhealthy target groups',
      'Setting up CloudWatch Logs agent, memory/disk custom metrics, and actionable alarm thresholds',
    ],
    tools: ['AWS EC2', 'IAM', 'VPC / Transit GW', 'EBS / EFS', 'S3', 'ALB / ASG', 'CloudWatch', 'Terraform'],
    sampleCommand: 'aws ec2 describe-instance-status --instance-ids i-0abc1234 --include-all-instances',
    outcome: 'Cloud networking and IAM policies verified with minimal blast radius and clean monitoring.',
  },
  {
    id: 'docker-kubernetes',
    title: 'Docker & Kubernetes (EKS / OpenShift)',
    shortTitle: 'Docker & Kubernetes',
    summary: 'Pod troubleshooting, YAML manifests, Helm charts, Ingress routing, and CI/CD pipelines.',
    detailedDescription:
      'Fast, methodical support across containerized stacks and orchestrated clusters. We diagnose image build failures, crashing pods, RBAC rejections, networking policies, and deployment pipelines alongside you.',
    tags: ['CrashLoopBackOff', 'YAML', 'Helm', 'Ingress', 'CI/CD'],
    icon: 'containers',
    bentoSpan: 'lg:col-span-7',
    metricTag: 'EKS · OpenShift · Helm',
    scenarios: [
      'Investigating CrashLoopBackOff, ImagePullBackOff, OOMKilled, and Pending pod scheduling failures',
      'Debugging Helm release rollbacks, template rendering errors, and ConfigMap/Secret mount mismatches',
      'Fixing NGINX/ALB Ingress routing, cert-manager TLS renewals, and CoreDNS resolution issues',
      'Optimizing multi-stage Dockerfiles to cut image size, build times, and CVE scan findings',
      'Troubleshooting GitHub Actions, GitLab CI, and Jenkins runners deploying into EKS or OpenShift',
    ],
    tools: ['Docker', 'Kubernetes', 'Amazon EKS', 'OpenShift', 'Helm', 'kubectl', 'Argo CD', 'GitHub Actions / Jenkins'],
    sampleCommand: "kubectl describe pod -n prod app-7f9c6d4b5-xk2p9 | sed -n '/Events:/,$p'",
    outcome: 'Workloads back to Ready status with clean manifests and repeatable CI/CD delivery.',
  },
  {
    id: 'web-db-networking',
    title: 'Web Servers, Databases & Networking',
    shortTitle: 'Web, DB & Networking',
    summary: 'Nginx, Apache, HAProxy, MySQL/PostgreSQL tuning, DNS, SSL/TLS, and Linux firewalls.',
    detailedDescription:
      'Resolve 502/504 gateway errors, slow SQL queries, certificate chain mistakes, and packet drops cleanly. We verify sockets, TLS handshakes, and query plans live so you leave with clear fixes.',
    tags: ['Nginx', 'HAProxy', 'MySQL / PostgreSQL', 'DNS', 'SSL/TLS', 'Firewalls'],
    icon: 'network',
    bentoSpan: 'lg:col-span-6',
    metricTag: '502/504 · TLS · SQL',
    scenarios: [
      'Diagnosing Nginx/Apache 502 Bad Gateway, 504 timeouts, upstream keepalive limits, and worker saturation',
      'Tuning HAProxy backends, health checks, sticky sessions, and TLS termination ciphers',
      'Investigating MySQL/PostgreSQL replication lag, lock contention, connection exhaustion, and slow queries',
      'Fixing DNS propagation, split-horizon records, expired intermediate SSL certificates, and mTLS handshakes',
      'Auditing nftables, iptables, firewalld, and ufw rules with tcpdump and ss packet-level tracing',
    ],
    tools: ['Nginx', 'Apache HTTPD', 'HAProxy', 'MySQL / MariaDB', 'PostgreSQL', 'BIND / Route 53', 'OpenSSL', 'firewalld / nftables'],
    sampleCommand: "ss -tulpn | grep -E ':(80|443|5432|3306)' && nginx -t",
    outcome: 'Gateway latency reduced, TLS chains validated, and database throughput stabilized.',
  },
  {
    id: 'incident-migration-support',
    title: 'Incident & Migration Support',
    shortTitle: 'Incident & Migration',
    summary: 'On-call P1 troubleshooting, server migration, security hardening, and performance bottlenecks.',
    detailedDescription:
      'Calm, structured technical pairing when stakes are high. From live P1 war rooms to zero-downtime host migrations and CIS baseline hardening, we help you execute cleanly under pressure.',
    tags: ['P1 Triage', 'Server Migration', 'CIS Hardening', 'Performance'],
    icon: 'shield',
    bentoSpan: 'lg:col-span-6',
    metricTag: 'P1 / P2 War-Room Ready',
    scenarios: [
      'Structured P1/P2 triage using USE/RED methods across CPU, memory, disk I/O, and network interfaces',
      'Planning cutover checklists, rsync/snapshot syncs, and fast DNS rollback plans for server migrations',
      'Applying SSH hardening, fail2ban, sudoers least-privilege, auditd rules, and CIS benchmark remediation',
      'Pinpointing tail-latency spikes using perf, iostat, vmstat, strace, and sar historical reports',
      'Writing crisp post-incident summaries, root-cause timelines, and preventive action items',
    ],
    tools: ['perf', 'strace', 'iostat / vmstat', 'sar', 'auditd', 'OpenSSH', 'CIS Benchmarks', 'Prometheus / Grafana'],
    sampleCommand: 'iostat -xz 1 3 && vmstat -S M 1 3',
    outcome: 'Production stability restored with clear post-mortem notes and hardened defaults.',
  },
];

export interface SupportPlan {
  id: string;
  name: string;
  badge?: string;
  priceLabel: string;
  billingCycle: string;
  idealFor: string;
  description: string;
  features: string[];
  ctaText: string;
  featured?: boolean;
}

export const SUPPORT_PLANS: SupportPlan[] = [
  {
    id: 'hourly',
    name: 'Hourly On-Demand',
    priceLabel: 'Flexible Hourly',
    billingCycle: 'Pay only for sessions you book',
    idealFor: 'Urgent P1 incidents & one-off tickets',
    description: 'Ideal when you are blocked on a specific production issue, failed deployment, or tricky script and need live help right away.',
    features: [
      'Direct 1-on-1 troubleshooting session',
      'Screen share via Zoom, Teams, or AnyDesk',
      'Live command explanation & fix verification',
      'No long-term contract or minimum retainer',
      'Brief recap of commands and checks used',
    ],
    ctaText: 'Book Hourly Session',
  },
  {
    id: 'weekly',
    name: 'Weekly Sprint',
    badge: 'Most Popular',
    priceLabel: 'Weekly Block',
    billingCycle: 'Dedicated hours across 5 working days',
    idealFor: 'Migrations, release weeks & heavy sprints',
    description: 'Built for engineers navigating a high-pressure rollout, cloud migration, patching cycle, or backlog of Jira tickets.',
    features: [
      'Scheduled daily check-ins + urgent escalation slot',
      'Priority scheduling across IST, UK, EU & US shifts',
      'Bash, YAML, Terraform & runbook review included',
      'Rollover option for minor unused sprint time',
      'Consistent engineer familiar with your stack',
    ],
    ctaText: 'Start Weekly Sprint',
    featured: true,
  },
  {
    id: 'monthly',
    name: 'Monthly Dedicated',
    priceLabel: 'Monthly Retainer',
    billingCycle: 'Predictable ongoing shift coverage',
    idealFor: 'Working engineers owning live environments',
    description: 'Steady 1-on-1 engineering partnership tailored to your role, shift schedule, and recurring Linux, Cloud, or DevOps responsibilities.',
    features: [
      'Consistent daily shift-aligned availability',
      'Dedicated senior Linux & DevOps mentor',
      'Architecture, RCA, patching & DR guidance',
      'Continuous script, CI/CD & K8s manifest reviews',
      'Written NDA & zero-credential-storage commitment',
    ],
    ctaText: 'Request Monthly Plan',
  },
];

export interface ComparisonRow {
  feature: string;
  hourly: string;
  weekly: string;
  monthly: string;
}

export const PLAN_COMPARISON: ComparisonRow[] = [
  { feature: 'Session format', hourly: '1-on-1 Screen Share / Call', weekly: '1-on-1 Screen Share / Call', monthly: '1-on-1 Screen Share / Call' },
  { feature: 'Response window', hourly: '~15 min in active shift', weekly: 'Priority same-shift', monthly: 'Reserved shift window' },
  { feature: 'Script / YAML / config review', hourly: 'During live session', weekly: 'Async + live included', monthly: 'Async + live included' },
  { feature: 'Time zone coverage', hourly: 'IST / UK / EU / US', weekly: 'IST / UK / EU / US', monthly: 'Aligned to your shift' },
  { feature: 'NDA & zero credential storage', hourly: 'Included', weekly: 'Included', monthly: 'Included' },
  { feature: 'Commitment', hourly: 'None (per session)', weekly: '1 week at a time', monthly: 'Month-to-month' },
];

export interface ShiftZone {
  region: string;
  zones: string;
  hoursNote: string;
}

export const SHIFT_ZONES: ShiftZone[] = [
  { region: 'India', zones: 'IST (UTC+5:30)', hoursNote: 'Morning, day & evening shifts' },
  { region: 'UK & Ireland', zones: 'GMT / BST', hoursNote: 'Business hours & release windows' },
  { region: 'Europe', zones: 'CET / CEST', hoursNote: 'Full workday overlap' },
  { region: 'United States & Canada', zones: 'EST / CST / PST', hoursNote: 'Live shift & on-call windows' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do you protect confidentiality and client data (NDA)?',
    answer:
      'Every session is strictly confidential. We never ask for, copy, or store passwords, SSH private keys, API tokens, or production database exports. You always remain logged in and keep full keyboard control during screen sharing, and you can redact hostnames or internal IPs before joining. Formal written NDAs are available on request for Weekly and Monthly plans.',
  },
  {
    question: 'Which screen-sharing and call tools do you support?',
    answer:
      'We connect using the tool that fits your workplace setup best: Zoom, Microsoft Teams, Google Meet, or AnyDesk (view-only by default). For corporate devices with strict browser policies, we can also troubleshoot over a standard audio call while you share sanitized command outputs.',
  },
  {
    question: 'What time zones and shift timings do you cover?',
    answer:
      'Sessions are scheduled across IST (India), UK (GMT/BST), Continental Europe (CET/CEST), and US/Canada shifts (EST, CST, and PST). Use the Quick Ticket Triage card or contact page to pick your stack and shift window so we confirm availability promptly.',
  },
  {
    question: 'Which Linux distributions and cloud/DevOps platforms are supported?',
    answer:
      'We cover RHEL 7/8/9, Rocky Linux, AlmaLinux, CentOS, Ubuntu LTS (18.04–24.04), Debian, Amazon Linux 2/2023, and SLES. On the cloud and DevOps side, we regularly support AWS (EC2, VPC, IAM, S3, EBS, EKS), Docker, Kubernetes, OpenShift, Helm, Terraform, Ansible, Nginx, Apache, HAProxy, MySQL, PostgreSQL, and CI/CD pipelines (GitHub Actions, GitLab CI, Jenkins).',
  },
  {
    question: 'How fast do you respond to urgent live Linux or DevOps tickets?',
    answer:
      'During active IST, UK, and US shift windows, typical initial response time on WhatsApp is within 15 minutes. We confirm stack fit, availability, and transparent upfront scope before the call begins.',
  },
  {
    question: 'Is this ethical 1-on-1 mentoring rather than taking over my job?',
    answer:
      'Yes. We work purely as a live technical mentor and troubleshooting partner. We do not impersonate you in meetings, interviews, or employer systems, and we do not log in to your employer’s accounts on your behalf. The goal is always to help you solve real problems safely while strengthening your own hands-on command of Linux, Cloud, and DevOps.',
  },
];

export const TECH_STACK_OPTIONS: string[] = [
  'RHEL / CentOS / Rocky / AlmaLinux',
  'Ubuntu / Debian / Amazon Linux',
  'Bash / Shell Scripting & Automation',
  'AWS Infrastructure (EC2 / IAM / VPC / EBS)',
  'Docker / Kubernetes / EKS / OpenShift',
  'Web Servers (Nginx / Apache / HAProxy)',
  'Databases (MySQL / PostgreSQL)',
  'Networking, DNS, SSL/TLS & Firewalls',
  'P1 Incident / Server Migration / Hardening',
  'Multiple / Not Sure Yet',
];

export const SHIFT_TIMING_OPTIONS: string[] = [
  'Immediate / Urgent P1 Triage',
  'IST Day Shift (9 AM – 6 PM IST)',
  'UK / Europe Shift (GMT / CET)',
  'US East Shift (EST)',
  'US Central / West Shift (CST / PST)',
  'Weekend Maintenance Window',
];
