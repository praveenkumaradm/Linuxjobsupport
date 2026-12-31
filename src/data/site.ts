export const SITE = {
  name: 'Linuxjobsupport',
  tagline: 'Real-Time Linux, Cloud & DevOps Job Support',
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
  { label: 'Plans', href: '/#plans' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/contact/' },
];

export interface ExpertiseArea {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  detailedDescription: string;
  tags: string[];
  icon: 'server' | 'terminal' | 'cloud' | 'containers' | 'network' | 'shield';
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
    tags: ['Bash', 'Cron', 'AWK / SED', 'Log Rotation', 'Backup Automation'],
    icon: 'terminal',
    scenarios: [
      'Debugging failing cron jobs caused by missing PATH, quoting bugs, or lockfile overlaps',
      'Parsing multi-gigabyte access and application logs using AWK, SED, grep, and jq pipelines',
      'Hardening backup scripts with exit codes, checksum validation, retention pruning, and alerting',
      'Converting manual runbooks into idempotent Bash scripts or modular Ansible playbooks',
      'Configuring logrotate rules so disk usage stays bounded without dropping active file descriptors',
    ],
    tools: ['Bash 5', 'Cron / systemd timers', 'AWK & SED', 'jq', 'rsync', 'logrotate', 'Ansible', 'Python basics'],
    sampleCommand: 'awk \'$9 ~ /^5/ {print $7}\' access.log | sort | uniq -c | sort -rn | head',
    outcome: 'Error-checked, auditable scripts ready for peer review and scheduled production execution.',
  },
  {
    id: 'aws-cloud-linux',
    title: 'AWS & Cloud Linux Infrastructure',
    shortTitle: 'AWS & Cloud Linux',
    summary: 'EC2, IAM, VPC, S3, EBS, Auto Scaling, and CloudWatch setup, debugging, and cost-safe sizing.',
    detailedDescription:
      'Practical troubleshooting for cloud-hosted Linux workloads. Whether an instance fails status checks, a security group blocks traffic, or Terraform state drifts, we trace the issue layer by layer in real time.',
    tags: ['EC2', 'IAM', 'VPC', 'S3', 'EBS', 'Auto Scaling', 'CloudWatch'],
    icon: 'cloud',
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
    tags: ['Pod Troubleshooting', 'YAML', 'Helm', 'Ingress', 'CI/CD'],
    icon: 'containers',
    scenarios: [
      'Investigating CrashLoopBackOff, ImagePullBackOff, OOMKilled, and Pending pod scheduling failures',
      'Debugging Helm release rollbacks, template rendering errors, and ConfigMap/Secret mount mismatches',
      'Fixing NGINX/ALB Ingress routing, cert-manager TLS renewals, and CoreDNS resolution issues',
      'Optimizing multi-stage Dockerfiles to cut image size, build times, and CVE scan findings',
      'Troubleshooting GitHub Actions, GitLab CI, and Jenkins runners deploying into EKS or OpenShift',
    ],
    tools: ['Docker', 'Kubernetes', 'Amazon EKS', 'OpenShift', 'Helm', 'kubectl', 'Argo CD', 'GitHub Actions / Jenkins'],
    sampleCommand: 'kubectl describe pod -n prod app-7f9c6d4b5-xk2p9 | sed -n \'/Events:/,$p\'',
    outcome: 'Workloads back to Ready status with clean manifests and repeatable CI/CD delivery.',
  },
  {
    id: 'web-db-networking',
    title: 'Web Servers, Databases & Networking',
    shortTitle: 'Web, DB & Networking',
    summary: 'Nginx, Apache, HAProxy, MySQL/PostgreSQL tuning, DNS, SSL/TLS, and Linux firewalls.',
    detailedDescription:
      'Resolve 502/504 gateway errors, slow SQL queries, certificate chain mistakes, and packet drops cleanly. We verify sockets, TLS handshakes, and query plans live so you leave with clear fixes.',
    tags: ['Nginx', 'Apache', 'HAProxy', 'MySQL / PostgreSQL', 'DNS', 'SSL/TLS', 'Firewalls'],
    icon: 'network',
    scenarios: [
      'Diagnosing Nginx/Apache 502 Bad Gateway, 504 timeouts, upstream keepalive limits, and worker saturation',
      'Tuning HAProxy backends, health checks, sticky sessions, and TLS termination ciphers',
      'Investigating MySQL/PostgreSQL replication lag, lock contention, connection exhaustion, and slow queries',
      'Fixing DNS propagation, split-horizon records, expired intermediate SSL certificates, and mTLS handshakes',
      'Auditing nftables, iptables, firewalld, and ufw rules with tcpdump and ss packet-level tracing',
    ],
    tools: ['Nginx', 'Apache HTTPD', 'HAProxy', 'MySQL / MariaDB', 'PostgreSQL', 'BIND / Route 53', 'OpenSSL', 'firewalld / nftables'],
    sampleCommand: 'ss -tulpn | grep -E \':(80|443|5432|3306)\' && nginx -t',
    outcome: 'Gateway latency reduced, TLS chains validated, and database throughput stabilized.',
  },
  {
    id: 'incident-migration-support',
    title: 'Incident & Migration Support',
    shortTitle: 'Incident & Migration',
    summary: 'On-call P1 troubleshooting, server migration, security hardening, and performance bottlenecks.',
    detailedDescription:
      'Calm, structured technical pairing when stakes are high. From live P1 war rooms to zero-downtime host migrations and CIS baseline hardening, we help you execute cleanly under pressure.',
    tags: ['P1 Troubleshooting', 'Migration', 'Hardening', 'Performance'],
    icon: 'shield',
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

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Share Issue & Tech Stack',
    description: 'Send a brief summary of your ticket, error message, distribution or cloud stack, and preferred shift window.',
    detail: 'No passwords, SSH keys, or sensitive client data required.',
  },
  {
    number: '02',
    title: 'Connect 1-on-1 via Screen Share / Call',
    description: 'Join a focused session over Zoom, Microsoft Teams, Google Meet, or AnyDesk while you keep full keyboard control.',
    detail: 'Direct engineer-to-engineer troubleshooting — no ticket queues.',
  },
  {
    number: '03',
    title: 'Resolve & Learn Live',
    description: 'Walk through diagnostics, validate the fix together, and understand the exact commands and verification checks.',
    detail: 'Leave ready to explain the root cause clearly in your standup or RCA.',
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
    name: 'Hourly On-Demand Support',
    priceLabel: 'Flexible Hourly',
    billingCycle: 'Pay only for sessions you book',
    idealFor: 'Urgent P1 incidents & one-off tickets',
    description: 'Ideal when you are blocked on a specific production issue, failed deployment, or tricky script and need immediate live help.',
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
    name: 'Weekly Sprint Support',
    badge: 'Most Practical for Active Projects',
    priceLabel: 'Weekly Block',
    billingCycle: 'Dedicated hours across 5 working days',
    idealFor: 'Migrations, release weeks & heavy sprints',
    description: 'Built for professionals navigating a high-pressure rollout, cloud migration, patching cycle, or backlog of Jira tickets.',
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
    name: 'Monthly Dedicated Job Support',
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
  { feature: 'Typical response window', hourly: 'As scheduled / urgent slot', weekly: 'Priority same-shift', monthly: 'Reserved shift window' },
  { feature: 'Script / YAML / config review', hourly: 'During live session', weekly: 'Included async + live', monthly: 'Included async + live' },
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
      'Sessions are scheduled across IST (India), UK (GMT/BST), Continental Europe (CET/CEST), and US/Canada shifts (EST, CST, and PST). When submitting a request on the contact page, simply select your shift window and preferred start time so we confirm exact availability before you commit.',
  },
  {
    question: 'Which Linux distributions and cloud/DevOps platforms are supported?',
    answer:
      'We cover RHEL 7/8/9, Rocky Linux, AlmaLinux, CentOS, Ubuntu LTS (18.04–24.04), Debian, Amazon Linux 2/2023, and SLES. On the cloud and DevOps side, we regularly support AWS (EC2, VPC, IAM, S3, EBS, EKS), Docker, Kubernetes, OpenShift, Helm, Terraform, Ansible, Nginx, Apache, HAProxy, MySQL, PostgreSQL, and CI/CD pipelines (GitHub Actions, GitLab CI, Jenkins).',
  },
  {
    question: 'How does pricing work without contracts or hidden fees?',
    answer:
      'All engagements are agreed upfront before a session starts based on your scope—Hourly On-Demand for isolated tickets, Weekly Sprint for focused release or migration weeks, or Monthly Dedicated for ongoing shift guidance. There are no surprise renewals, fake countdown discounts, or hidden platform fees.',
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
