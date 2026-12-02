/**
 * ============================================================================
 *  PROJECTS — shown as cards with a detailed view.
 *  - "type" is shown as a label and used by the filter:
 *      "Professional" | "PoC / R&D" | "Platform Engineering" | "Personal" | "Academic"
 *  - "featured: true" makes a card larger.
 *  - "flow" is the small workflow diagram in the details view (optional).
 *  - "github": paste a repository URL to show a GitHub button (leave "" if none).
 * ============================================================================
 */
import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "azure-secure-app-platform",
    title: "Secure Azure Application Platform with Bicep",
    type: "Platform Engineering",
    context: "Azure · Bicep · GitHub Actions",
    featured: true,
    icon: "CloudCog",
    accent: "blue",
    overview:
      "An Azure application platform defined entirely in Bicep where only Front Door is public — every other hop stays inside the VNet or is locked to a single caller.",
    problem:
      "Applications on Container Apps and App Service needed global delivery and WAF protection without exposing backends, registries or secrets to the internet, plus a CI/CD path that works with private endpoints.",
    solution:
      "Front Door (WAF) → Application Gateway (WAF, locked to our Front Door ID) → internal Container Apps environment and private App Service. ACR and Key Vault sit behind private endpoints with private DNS, workloads use managed identities, and GitHub Actions deploys through OIDC with VNet-injected runners.",
    contributions: [
      "Modular Bicep for networking, Front Door, App Gateway, Container Apps, App Service, ACR, Key Vault and private endpoints.",
      "Two-layer lockdown: NSG allows only the AzureFrontDoor.Backend service tag, and a WAF custom rule validates the X-Azure-FDID header.",
      "Path-based routing (/, /api/*, /admin/*) driven from .bicepparam files.",
      "Least-privilege RBAC with managed identities (AcrPull, AcrPush, Key Vault Secrets User) and GitHub OIDC — no stored secrets.",
      "Diagnostic settings to Log Analytics with KQL queries for WAF blocks, Front Door status codes and app logs.",
    ],
    tech: ["Bicep", "Azure Front Door", "Application Gateway WAF", "Azure Container Apps", "App Service", "Private Endpoints", "Private DNS", "ACR", "Key Vault", "GitHub Actions OIDC", "Log Analytics"],
    flow: [
      { label: "Client", icon: "Users" },
      { label: "Front Door + WAF", icon: "Waypoints" },
      { label: "App Gateway + WAF", icon: "BrickWall" },
      { label: "Container Apps", icon: "Container" },
      { label: "Key Vault / ACR (private)", icon: "KeyRound" },
    ],
    github: "",
  },
  {
    slug: "legacy-modernization",
    title: "Legacy Application Modernization & Migration",
    type: "Professional",
    context: "Komatsu Pakistan Soft",
    featured: true,
    icon: "ServerCog",
    accent: "cyan",
    overview:
      "End-to-end modernization of a legacy web application from Windows Server 2016 + PostgreSQL 11 to Windows Server 2025 + PostgreSQL 18.",
    problem:
      "The application ran on an ageing, end-of-support OS and database stack, creating security, maintainability and sustainability risk.",
    solution:
      "Rebuilt the hosting environment on current-generation Windows Server and PostgreSQL, redeployed the full-stack application with its dependencies and services, and validated it thoroughly before production use.",
    contributions: [
      "Led the migration end to end — planning, build, deployment and validation.",
      "Configured application dependencies, database connectivity, services and required configuration.",
      "Ran post-migration testing and resolved OS, database, application and compatibility issues.",
      "Delivered a supported platform with an improved security posture and long-term maintainability.",
    ],
    tech: ["Windows Server 2025", "PostgreSQL 18", "IIS / Web Stack", "Migration Testing"],
    flow: [
      { label: "Assess legacy stack", icon: "ScanSearch" },
      { label: "Build new servers", icon: "Server" },
      { label: "Migrate database", icon: "Database" },
      { label: "Deploy app", icon: "Rocket" },
      { label: "Validate", icon: "ListChecks" },
    ],
    github: "",
  },
  {
    slug: "zero-trust-m365",
    title: "Zero Trust Identity & Endpoint Security on Microsoft 365",
    type: "Professional",
    context: "Ayra Engineering Consultant",
    featured: true,
    icon: "Fingerprint",
    accent: "purple",
    overview:
      "Enterprise Microsoft 365 security built on Entra ID Conditional Access, Intune compliance and Microsoft Defender — secure by default for every user and device.",
    problem:
      "The organization needed strong identity controls, consistent device security and protection against phishing and ransomware across its Microsoft 365 tenant.",
    solution:
      "Combined risk-, device-, location- and app-aware Conditional Access with custom authentication strengths, Intune compliance and hardening, Defender for Endpoint and Defender for Office 365, and privileged-access controls.",
    contributions: [
      "Custom authentication strengths, MFA enforcement and fine-grained Conditional Access policies.",
      "RBAC aligned with Zero Trust and Joiner-Mover-Leaver identity lifecycle.",
      "Intune compliance/configuration profiles, USB restrictions, BitLocker and ASR rules.",
      "Defender for Endpoint (EDR) and Defender for Office 365 (Safe Links, Safe Attachments, anti-phishing).",
      "Secure admin workstations, admin password rotation, access reviews and least privilege.",
    ],
    tech: ["Entra ID", "Conditional Access", "Intune", "Defender for Endpoint", "Defender for Office 365", "Exchange Online", "DLP"],
    flow: [
      { label: "User sign-in", icon: "Users" },
      { label: "Entra ID + MFA", icon: "Fingerprint" },
      { label: "Conditional Access", icon: "ShieldCheck" },
      { label: "Intune compliance", icon: "MonitorSmartphone" },
      { label: "Microsoft 365 apps", icon: "LayoutGrid" },
    ],
    github: "",
  },
  {
    slug: "windows-autopilot",
    title: "Zero-Touch Device Provisioning with Windows Autopilot",
    type: "Professional",
    context: "Ayra Engineering Consultant",
    icon: "Laptop",
    accent: "purple",
    overview:
      "Standardized, automated Day-0 device onboarding using Windows Autopilot, Intune and Entra ID.",
    problem:
      "Manual device setup was slow and inconsistent, and new devices were not guaranteed to be compliant before reaching users.",
    solution:
      "Zero-touch and self-deploying Autopilot profiles that join devices to Entra ID (or Hybrid Join), apply compliance policies, Conditional Access and security baselines, and deploy apps automatically.",
    contributions: [
      "Built user-driven zero-touch and self-deploying deployment profiles.",
      "Configured Entra Join and Hybrid Join scenarios.",
      "Integrated compliance, Conditional Access and security baselines into provisioning.",
      "Defined lifecycle workflows for reset, reprovisioning and hardware replacement.",
    ],
    tech: ["Windows Autopilot", "Intune", "Entra ID", "Hybrid Join", "Security Baselines"],
    flow: [
      { label: "Register device", icon: "Laptop" },
      { label: "Autopilot profile", icon: "Settings" },
      { label: "Entra join", icon: "Fingerprint" },
      { label: "Policies & apps", icon: "PackageCheck" },
      { label: "User ready", icon: "UserCheck" },
    ],
    github: "",
  },
  {
    slug: "fortigate-sdwan",
    title: "FortiGate SD-WAN & Secure Remote Access",
    type: "Professional",
    context: "Ayra Engineering Consultant",
    icon: "BrickWall",
    accent: "emerald",
    overview:
      "Secure, highly available internet connectivity and remote access built on a Fortinet FortiGate 61F.",
    problem:
      "The office needed resilient internet connectivity, network segmentation and encrypted access for remote and work-from-home users.",
    solution:
      "Configured WAN/LAN interfaces, segmentation and DHCP, implemented SD-WAN for load balancing and link redundancy, and deployed SSL and IPsec VPN.",
    contributions: [
      "Designed and deployed the FortiGate firewall and security policies.",
      "SD-WAN with intelligent routing, load balancing and failover.",
      "SSL and IPsec VPN for encrypted remote access to internal resources.",
      "Ongoing performance monitoring and documented network standards.",
    ],
    tech: ["FortiGate 61F", "SD-WAN", "IPsec VPN", "SSL VPN", "Network Segmentation", "DHCP"],
    flow: [
      { label: "ISP links", icon: "Globe" },
      { label: "SD-WAN", icon: "Split" },
      { label: "FortiGate policies", icon: "BrickWall" },
      { label: "Segmented LAN", icon: "Network" },
      { label: "VPN users", icon: "Lock" },
    ],
    github: "",
  },
  {
    slug: "aws-multi-env",
    title: "AWS Multi-Environment Web Platform",
    type: "Professional",
    context: "Human Focus Technologies",
    icon: "Cloud",
    accent: "amber",
    overview:
      "Production, development and test environments on AWS for public web applications, with isolated developer environments and automated backups.",
    problem:
      "Developers needed to build and test independently without affecting shared or production systems, while production needed reliable recovery and monitoring.",
    solution:
      "EC2 (Windows Server + IIS) application hosts with Amazon RDS backends and S3 for static content, dedicated dev instances with isolated RDS databases, least-privilege IAM and CloudWatch alarms.",
    contributions: [
      "Designed dev, test and production environments with EC2, S3, RDS, Route 53, IAM and CloudWatch.",
      "Dedicated developer environments with isolated databases.",
      "Automated EC2 and RDS snapshot/backup strategy for rapid recovery.",
      "IAM role-based least privilege and CloudWatch monitoring with notifications.",
    ],
    tech: ["Amazon EC2", "Amazon RDS", "Amazon S3", "Route 53", "IAM", "CloudWatch", "IIS"],
    flow: [
      { label: "Route 53", icon: "Globe" },
      { label: "EC2 (IIS)", icon: "Server" },
      { label: "Amazon RDS", icon: "Database" },
      { label: "S3 static", icon: "Archive" },
      { label: "CloudWatch", icon: "Activity" },
    ],
    github: "",
  },
  {
    slug: "azure-devops-cicd",
    title: "Azure DevOps CI/CD with Approval Gates",
    type: "Professional",
    context: "Human Focus Technologies",
    icon: "Infinity",
    accent: "cyan",
    overview:
      "Classic and YAML pipelines that automate builds and environment-specific deployments with controlled, auditable production releases.",
    problem:
      "Manual deployments were error-prone and developers needed self-service environments for building and testing features.",
    solution:
      "Developer-focused pipelines that provision dedicated environments, plus release pipelines to dev, test and staging with automated and manual approval gates before production.",
    contributions: [
      "Designed and maintained Classic and YAML pipelines.",
      "Automated provisioning and configuration of developer environments.",
      "Environment-specific deployments with approval gates.",
      "Pipeline security and version-control integration best practices.",
    ],
    tech: ["Azure DevOps", "YAML Pipelines", "Classic Releases", "Approval Gates", "Git"],
    flow: [
      { label: "Commit", icon: "GitBranch" },
      { label: "Build", icon: "Package" },
      { label: "Dev / Test", icon: "FlaskConical" },
      { label: "Approval gate", icon: "UserCheck" },
      { label: "Production", icon: "Rocket" },
    ],
    github: "",
  },
  {
    slug: "endpoint-central",
    title: "Enterprise Patch & Endpoint Management",
    type: "Professional",
    context: "Human Focus Technologies",
    icon: "MonitorSmartphone",
    accent: "orange",
    overview:
      "ManageEngine Endpoint Central Cloud rolled out to centrally manage, patch and secure Windows, macOS and Linux endpoints.",
    problem:
      "Unpatched endpoints and unauthorized software were increasing security risk, and device provisioning required too much manual effort.",
    solution:
      "SLA-driven automated patching, automated software and OS deployment, application control, web filtering and BitLocker encryption — with compliance reporting.",
    contributions: [
      "Enterprise patch management across Windows, macOS and Linux.",
      "Automated software deployment and zero-touch OS deployment.",
      "Policies that detect, block and uninstall unauthorized applications.",
      "BitLocker encryption and compliance/patching reports.",
    ],
    tech: ["ManageEngine Endpoint Central Cloud", "Application Control Plus", "BitLocker", "OS Deployment"],
    flow: [
      { label: "Scan endpoints", icon: "ScanSearch" },
      { label: "Approve patches", icon: "ListChecks" },
      { label: "Deploy", icon: "RefreshCw" },
      { label: "Enforce policy", icon: "Lock" },
      { label: "Report", icon: "Activity" },
    ],
    github: "",
  },
  {
    slug: "azure-sre-poc",
    title: "Azure SRE — R&D & Proof of Concept",
    type: "PoC / R&D",
    context: "Komatsu Pakistan Soft",
    icon: "Gauge",
    accent: "blue",
    overview:
      "Research and a hands-on PoC environment to evaluate Azure SRE for reliability, observability and incident response.",
    problem:
      "The team wanted to understand whether Azure SRE practices and tooling could improve application reliability and operational efficiency.",
    solution:
      "Researched the architecture and principles, deployed a PoC environment with the Development team, and documented findings and recommendations for enterprise adoption.",
    contributions: [
      "Evaluated architecture, observability, reliability and automation features.",
      "Deployed the PoC environment with the Development team.",
      "Assessed impact on availability, monitoring, incident response and scalability.",
      "Documented recommendations for potential enterprise adoption.",
    ],
    tech: ["Azure", "Azure SRE", "Observability", "Incident Response"],
    github: "",
  },
  {
    slug: "epm-evaluation",
    title: "Endpoint Privilege Management Evaluation",
    type: "PoC / R&D",
    context: "Komatsu Pakistan Soft",
    icon: "UserCheck",
    accent: "rose",
    overview:
      "A structured PoC comparing Delinea Privilege Manager and Microsoft Endpoint Privilege Management.",
    problem:
      "The organization needed to choose a solution for removing local admin rights while still allowing controlled elevation.",
    solution:
      "Functional testing across endpoint scenarios and a side-by-side comparison of capabilities, architecture, integration and licensing.",
    contributions: [
      "Evaluated local admin management, elevation, application control and policy flexibility.",
      "Validated elevation, policy enforcement and user experience in multiple scenarios.",
      "Compared deployment architecture, Microsoft ecosystem integration and licensing.",
    ],
    tech: ["Microsoft EPM", "Intune", "Delinea Privilege Manager"],
    github: "",
  },
];
