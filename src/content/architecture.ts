/**
 * ============================================================================
 *  ARCHITECTURE DIAGRAMS — "How I Engineer Modern Cloud Platforms".
 *  Each diagram is drawn on a 1000 x 560 canvas.
 *  - nodes: x / y is the CENTRE of the box. "info" is shown on hover/tap.
 *  - edges: connect node ids. "dashed: true" for optional/management paths.
 *  - groups: background boxes (VNets, subnets, environments).
 * ============================================================================
 */
import type { ArchitectureDiagram } from "./types";

export const architectureDiagrams: ArchitectureDiagram[] = [
  {
    id: "hub-spoke",
    title: "Azure Hub-and-Spoke Networking",
    shortTitle: "Hub & Spoke",
    summary:
      "One central 'hub' network holds the shared security services; each application lives in its own 'spoke'. All traffic passes through the hub, so it can be inspected and controlled in one place.",
    takeaways: [
      "Central inspection — every spoke routes through Azure Firewall via user-defined routes.",
      "Isolation — workloads are separated into spokes, limiting blast radius.",
      "Hybrid connectivity — on-premises reaches Azure through a single, secured gateway.",
      "No public admin ports — management goes through Azure Bastion.",
    ],
    groups: [
      { label: "On-premises", x: 8, y: 150, w: 164, h: 260, accent: "slate" },
      { label: "Hub VNet", x: 207, y: 60, w: 186, h: 450, accent: "blue" },
      { label: "Spoke 1 — Applications", x: 548, y: 50, w: 440, h: 200, accent: "cyan" },
      { label: "Spoke 2 — Workloads & data", x: 548, y: 315, w: 440, h: 200, accent: "purple" },
    ],
    nodes: [
      { id: "onprem", label: "Corporate network", sub: "Sites & users", icon: "Building2", accent: "slate", x: 90, y: 280, info: "Office networks and data centres that need private access to Azure." },
      { id: "vpn", label: "VPN Gateway", sub: "Site-to-site", icon: "Lock", accent: "blue", x: 300, y: 150, info: "Encrypted tunnel (IPsec) between on-premises and Azure." },
      { id: "fw", label: "Azure Firewall", sub: "Central policy", icon: "BrickWall", accent: "rose", x: 300, y: 290, info: "Inspects and filters traffic between spokes, to/from on-premises and to the internet." },
      { id: "bastion", label: "Azure Bastion", sub: "Secure admin", icon: "Terminal", accent: "blue", x: 300, y: 430, info: "Browser-based RDP/SSH so no VM needs a public IP." },
      { id: "apps", label: "App workloads", sub: "Apps & APIs", icon: "Container", accent: "cyan", x: 650, y: 160, info: "Application tier, reachable only through the hub." },
      { id: "pe", label: "Private endpoints", sub: "Key Vault · ACR", icon: "KeyRound", accent: "cyan", x: 880, y: 160, info: "Platform services exposed only on private IPs inside the VNet." },
      { id: "vms", label: "VM workloads", sub: "Line-of-business", icon: "Server", accent: "purple", x: 650, y: 425, info: "Virtual machines for workloads that aren't containerised." },
      { id: "data", label: "Data services", sub: "Databases & storage", icon: "Database", accent: "purple", x: 880, y: 425, info: "Databases and storage with public access disabled." },
    ],
    edges: [
      { from: "onprem", to: "vpn", label: "IPsec" },
      { from: "vpn", to: "fw" },
      { from: "fw", to: "apps", label: "peering + UDR" },
      { from: "fw", to: "vms", label: "peering + UDR" },
      { from: "apps", to: "pe", label: "link" },
      { from: "vms", to: "data" },
      { from: "bastion", to: "vms", dashed: true, label: "admin" },
    ],
  },
  {
    id: "container-apps",
    title: "Azure Container Apps Deployment Architecture",
    shortTitle: "Container Apps",
    summary:
      "Only Front Door faces the internet. Requests flow through two web application firewalls into a private Container Apps environment, and apps fetch images and secrets over private links using managed identities.",
    takeaways: [
      "Single public entry point — Front Door with WAF at the global edge.",
      "Locked origin — App Gateway accepts traffic only from our Front Door (NSG + X-Azure-FDID rule).",
      "Path-based routing — '/', '/api/*' and internal workers in an internal environment.",
      "No secrets in code — managed identities pull from ACR and Key Vault over private endpoints.",
    ],
    groups: [
      { label: "Virtual network", x: 405, y: 40, w: 588, h: 490, accent: "blue" },
      { label: "Apps env (internal)", x: 607, y: 95, w: 186, h: 410, accent: "cyan" },
    ],
    nodes: [
      { id: "client", label: "Users", sub: "HTTPS", icon: "Users", accent: "slate", x: 85, y: 280, info: "Visitors and API clients anywhere in the world." },
      { id: "afd", label: "Front Door", sub: "Global edge + WAF", icon: "Waypoints", accent: "blue", x: 290, y: 280, info: "Global load balancer and CDN with WAF, bot protection and rate limiting." },
      { id: "agw", label: "App Gateway", sub: "Regional WAF", icon: "BrickWall", accent: "rose", x: 495, y: 280, info: "Regional WAF; only accepts requests carrying our Front Door ID, then routes by path." },
      { id: "web", label: "ca-web", sub: "Route: /", icon: "Globe", accent: "cyan", x: 700, y: 170, info: "Front-end container app." },
      { id: "api", label: "ca-api", sub: "Route: /api/*", icon: "Code", accent: "cyan", x: 700, y: 300, info: "API container app." },
      { id: "worker", label: "ca-worker", sub: "Internal only", icon: "Cpu", accent: "cyan", x: 700, y: 430, info: "Background worker with no external ingress — only reachable from inside the environment." },
      { id: "acr", label: "Registry (ACR)", sub: "Private endpoint", icon: "Package", accent: "purple", x: 905, y: 170, info: "Images pulled with a managed identity (AcrPull) over a private endpoint." },
      { id: "kv", label: "Key Vault", sub: "Private endpoint", icon: "KeyRound", accent: "purple", x: 905, y: 300, info: "Secrets read with a managed identity (Key Vault Secrets User)." },
      { id: "law", label: "Log Analytics", sub: "Logs & KQL", icon: "Activity", accent: "emerald", x: 905, y: 430, info: "Container, WAF and Front Door logs for troubleshooting and alerting." },
    ],
    edges: [
      { from: "client", to: "afd", label: "HTTPS" },
      { from: "afd", to: "agw", label: "FDID" },
      { from: "agw", to: "web", label: "/" },
      { from: "agw", to: "api", label: "/api/*" },
      { from: "api", to: "worker", dashed: true },
      { from: "web", to: "acr", dashed: true, label: "pull" },
      { from: "api", to: "kv", dashed: true, label: "secrets" },
      { from: "worker", to: "law", dashed: true, label: "logs" },
    ],
  },
  {
    id: "devsecops",
    title: "CI/CD and DevSecOps Pipeline",
    shortTitle: "DevSecOps Pipeline",
    summary:
      "Every change goes through the same automated path: build, security scanning, a trusted registry, a staging deployment and an approval gate before production — then monitoring feeds lessons back to the team.",
    takeaways: [
      "Shift-left — code, IaC and secret scanning before anything is published.",
      "No long-lived credentials — pipelines authenticate with OIDC federation.",
      "Controlled releases — staging first, then a manual approval gate for production.",
      "Closed loop — production telemetry drives the next change.",
    ],
    nodes: [
      { id: "code", label: "Code", sub: "Git · Pull request", icon: "GitBranch", accent: "slate", x: 85, y: 180, info: "Changes are proposed through pull requests with review." },
      { id: "build", label: "Build", sub: "Compile · Test", icon: "Package", accent: "blue", x: 290, y: 180, info: "Automated build and tests in Azure DevOps or GitHub Actions." },
      { id: "scan", label: "Security Scan", sub: "SAST · IaC · Secrets", icon: "ScanSearch", accent: "rose", x: 495, y: 180, info: "Code, infrastructure-as-code and secret scanning; failures stop the pipeline." },
      { id: "acr", label: "Registry", sub: "Trusted images", icon: "Boxes", accent: "purple", x: 700, y: 180, info: "Only images that passed the checks are pushed and tagged." },
      { id: "stage", label: "Deploy Staging", sub: "Automated", icon: "FlaskConical", accent: "cyan", x: 905, y: 180, info: "Automatic deployment to a staging environment for validation." },
      { id: "gate", label: "Approval Gate", sub: "Manual review", icon: "UserCheck", accent: "amber", x: 905, y: 400, info: "A person approves before anything reaches production — auditable releases." },
      { id: "prod", label: "Production", sub: "Rolling / revisions", icon: "Rocket", accent: "emerald", x: 700, y: 400, info: "Release to production with a safe rollout strategy." },
      { id: "monitor", label: "Monitoring", sub: "Logs · Metrics · Alerts", icon: "Activity", accent: "emerald", x: 495, y: 400, info: "Observability and alerting on the running service." },
      { id: "oidc", label: "OIDC Identity", sub: "Least privilege", icon: "KeyRound", accent: "purple", x: 290, y: 400, info: "Federated, short-lived credentials scoped to exactly what each pipeline needs." },
    ],
    edges: [
      { from: "code", to: "build" },
      { from: "build", to: "scan" },
      { from: "scan", to: "acr" },
      { from: "acr", to: "stage" },
      { from: "stage", to: "gate" },
      { from: "gate", to: "prod" },
      { from: "prod", to: "monitor", label: "logs" },
      { from: "monitor", to: "code", dashed: true, label: "feedback" },
      { from: "oidc", to: "build", dashed: true, label: "OIDC" },
    ],
  },
  {
    id: "secure-infra",
    title: "Secure Cloud Infrastructure",
    shortTitle: "Secure Infrastructure",
    summary:
      "Defence in depth: traffic is filtered at the edge, applications run in segmented subnets, and sensitive services are only reachable on private addresses — with everything logged centrally.",
    takeaways: [
      "Layered filtering — WAF at the edge, NSGs on every subnet.",
      "Private by default — public network access disabled on data and secret stores.",
      "Identity over passwords — managed identities with least-privilege RBAC.",
      "Visibility — diagnostics and posture monitoring in one place.",
    ],
    groups: [
      { label: "Virtual network", x: 395, y: 40, w: 598, h: 490, accent: "blue" },
      { label: "Private endpoints", x: 607, y: 70, w: 186, h: 440, accent: "purple" },
    ],
    nodes: [
      { id: "internet", label: "Internet", sub: "Untrusted", icon: "Globe", accent: "slate", x: 85, y: 285, info: "All external traffic is untrusted by default." },
      { id: "waf", label: "WAF / Edge", sub: "OWASP rules", icon: "Shield", accent: "rose", x: 290, y: 285, info: "Web application firewall blocks common attacks before they reach the network." },
      { id: "app", label: "App subnet", sub: "NSG enforced", icon: "Layers", accent: "cyan", x: 495, y: 285, info: "Application tier in its own subnet with network security group rules." },
      { id: "mi", label: "Managed Identity", sub: "RBAC", icon: "Fingerprint", accent: "amber", x: 495, y: 450, info: "Apps authenticate to Azure services without stored passwords." },
      { id: "kv", label: "Key Vault", sub: "Private IP", icon: "KeyRound", accent: "purple", x: 700, y: 150, info: "Secrets and certificates — public access disabled." },
      { id: "db", label: "Database", sub: "Private IP", icon: "Database", accent: "purple", x: 700, y: 290, info: "Data store reachable only from inside the VNet." },
      { id: "st", label: "Storage", sub: "Private IP", icon: "Archive", accent: "purple", x: 700, y: 430, info: "Blob/file storage behind a private endpoint." },
      { id: "dns", label: "Private DNS", sub: "privatelink.*", icon: "Waypoints", accent: "blue", x: 905, y: 150, info: "Resolves service names to private IPs inside the network." },
      { id: "law", label: "Monitoring", sub: "Logs · Posture", icon: "Radar", accent: "emerald", x: 905, y: 430, info: "Diagnostics, audit logs and security posture in one workspace." },
    ],
    edges: [
      { from: "internet", to: "waf" },
      { from: "waf", to: "app", label: "filtered" },
      { from: "app", to: "kv" },
      { from: "app", to: "db" },
      { from: "app", to: "st" },
      { from: "mi", to: "app", dashed: true, label: "identity" },
      { from: "kv", to: "dns", dashed: true },
      { from: "st", to: "law", dashed: true, label: "logs" },
    ],
  },
  {
    id: "identity-endpoint",
    title: "Enterprise Identity and Endpoint Security",
    shortTitle: "Identity & Endpoint",
    summary:
      "Access to company apps is decided at every sign-in: who the user is, how risky the sign-in looks, and whether the device is managed, compliant and healthy. Only then is access granted.",
    takeaways: [
      "Zero Trust — never trust by default; verify user, device and context every time.",
      "Secure from Day 0 — Autopilot provisions devices with policies already applied.",
      "Device health matters — Defender risk feeds Intune compliance.",
      "Adaptive access — Conditional Access grants, requires MFA or blocks.",
    ],
    nodes: [
      { id: "autopilot", label: "Windows Autopilot", sub: "Zero-touch", icon: "Sparkles", accent: "purple", x: 290, y: 100, info: "Devices arrive ready: joined, configured and compliant before first use." },
      { id: "user", label: "User", sub: "Employee", icon: "Users", accent: "slate", x: 85, y: 280, info: "An employee signing in to work apps." },
      { id: "device", label: "Managed device", sub: "Intune enrolled", icon: "Laptop", accent: "purple", x: 290, y: 280, info: "Corporate device managed by Intune." },
      { id: "entra", label: "Entra ID", sub: "MFA · Auth strength", icon: "Fingerprint", accent: "blue", x: 495, y: 280, info: "Verifies identity with MFA and strong authentication methods." },
      { id: "risk", label: "Identity risk", sub: "Sign-in signals", icon: "Radar", accent: "rose", x: 700, y: 100, info: "User and sign-in risk signals feed access decisions." },
      { id: "ca", label: "Conditional Access", sub: "Policy engine", icon: "ShieldCheck", accent: "cyan", x: 700, y: 280, info: "Evaluates user, risk, device compliance, location and app sensitivity." },
      { id: "apps", label: "Microsoft 365", sub: "Access granted", icon: "LayoutGrid", accent: "emerald", x: 905, y: 280, info: "Exchange, Teams, SharePoint and other apps — only after all checks pass." },
      { id: "defender", label: "Defender", sub: "Endpoint · EDR · ASR", icon: "Shield", accent: "rose", x: 290, y: 455, info: "Detects threats on the device and reports its risk level." },
      { id: "intune", label: "Intune", sub: "Compliance · BitLocker", icon: "ListChecks", accent: "purple", x: 700, y: 455, info: "Is the device encrypted, patched and healthy? The result goes to Conditional Access." },
    ],
    edges: [
      { from: "autopilot", to: "device", dashed: true, label: "Day-0" },
      { from: "user", to: "device" },
      { from: "device", to: "entra", label: "sign-in" },
      { from: "entra", to: "ca" },
      { from: "risk", to: "ca", dashed: true },
      { from: "ca", to: "apps", label: "grant" },
      { from: "defender", to: "intune", label: "device risk" },
      { from: "intune", to: "ca", label: "compliant?" },
    ],
  },
];
