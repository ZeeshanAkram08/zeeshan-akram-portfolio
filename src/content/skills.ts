/**
 * ============================================================================
 *  TECHNICAL EXPERTISE — categories and the skills inside them.
 *  - Add a skill: copy one { name, description, icon } block inside "items".
 *  - "tag" is optional: use it only for honest context ("Production", "PoC / R&D").
 *  - "visual" picks the small illustration shown for the category:
 *      "aws" | "azure" | "pipeline" | "ecosystem" | "topology" | "soc" | "endpoint"
 * ============================================================================
 */
import type { SkillCategory } from "./types";

export const skillCategories: SkillCategory[] = [
  {
    id: "azure",
    title: "Cloud Computing — Microsoft Azure",
    shortTitle: "Azure",
    summary:
      "Cloud architecture, networking, security and platform reliability on Azure — from VNets and firewalls to containerised app hosting.",
    icon: "Cloud",
    accent: "blue",
    visual: "azure",
    items: [
      { name: "Azure Virtual Machines", icon: "Server", description: "Compute infrastructure, VM management and operational administration." },
      { name: "Azure Networking", icon: "Network", description: "VNets, subnets, NSGs, routing, private connectivity and network architecture." },
      { name: "Azure App Service", icon: "Globe", description: "Application hosting, deployment, configuration and platform management." },
      { name: "Azure Container Apps", icon: "Container", description: "Containerised app hosting, revisions, scaling and deployment strategies." },
      { name: "Azure Firewall", icon: "BrickWall", description: "Centralised network security, traffic filtering and firewall policy management." },
      { name: "Azure Front Door", icon: "Waypoints", description: "Global application delivery, routing, acceleration and WAF-based protection." },
      { name: "Azure SRE", icon: "Gauge", tag: "PoC / R&D", description: "Reliability-focused operations: observability, automation, availability and incident response." },
    ],
  },
  {
    id: "aws",
    title: "Cloud Computing — AWS",
    shortTitle: "AWS",
    summary:
      "Designed and operated AWS environments for development, testing and production workloads with least-privilege access and proactive monitoring.",
    icon: "CloudCog",
    accent: "amber",
    visual: "aws",
    items: [
      { name: "Amazon EC2", icon: "Server", tag: "Production", description: "Instance provisioning, Windows Server + IIS hosting, snapshots and availability." },
      { name: "Amazon RDS", icon: "Database", tag: "Production", description: "Managed relational databases, isolated dev databases and automated backups." },
      { name: "Amazon S3", icon: "Archive", tag: "Production", description: "Object storage for static content, data management, access policies and storage security." },
      { name: "Amazon Route 53", icon: "Globe", description: "DNS management, domain routing and health-check based routing." },
      { name: "AWS Lambda", icon: "Zap", description: "Serverless computing, event-driven execution and automation." },
      { name: "IAM & CloudWatch", icon: "KeyRound", tag: "Production", description: "Role-based least-privilege access, monitoring, alarms and notifications." },
    ],
  },
  {
    id: "devops",
    title: "DevOps & DevSecOps",
    shortTitle: "DevOps",
    summary:
      "Automated, auditable delivery: CI/CD pipelines with approval gates, container builds, infrastructure as code and security built into every stage.",
    icon: "Workflow",
    accent: "cyan",
    visual: "pipeline",
    items: [
      { name: "Azure DevOps", icon: "Infinity", tag: "Production", description: "Classic & YAML CI/CD pipelines, environment-specific releases and approval gates." },
      { name: "GitHub Actions", icon: "GitBranch", description: "Workflow automation, container build & deploy pipelines and GitHub-based CI/CD." },
      { name: "DevSecOps", icon: "ShieldCheck", description: "Integrating security checks throughout the software delivery lifecycle." },
      { name: "Pipeline Security", icon: "KeyRound", description: "Secret management, OIDC/secure authentication, permissions and least privilege." },
      { name: "Containerization", icon: "Container", description: "Docker image building, tagging and container registry integration." },
      { name: "Infrastructure as Code", icon: "FileCode", description: "Terraform and Bicep for repeatable Azure infrastructure provisioning." },
      { name: "Deployment Automation", icon: "Rocket", description: "Automated infrastructure and application deployment workflows." },
    ],
  },
  {
    id: "m365",
    title: "Microsoft 365 & Enterprise IT",
    shortTitle: "Microsoft 365",
    summary:
      "Enterprise-scale Microsoft 365: Zero Trust identity, endpoint management, threat protection and collaboration — built secure-by-default.",
    icon: "Building2",
    accent: "purple",
    visual: "ecosystem",
    items: [
      { name: "Microsoft Entra ID", icon: "Fingerprint", tag: "Production", description: "IAM, MFA & authentication strengths, Conditional Access, RBAC and identity lifecycle." },
      { name: "Microsoft Intune", icon: "MonitorSmartphone", tag: "Production", description: "Compliance & configuration profiles, Windows Autopilot, BitLocker and app deployment." },
      { name: "Microsoft Defender", icon: "Shield", tag: "Production", description: "Defender for Endpoint (EDR), ASR rules and Defender for Office 365 protection." },
      { name: "Exchange Online", icon: "Mail", tag: "Production", description: "Mail flow, connectors, transport rules, DLP and retention policies." },
      { name: "Microsoft SharePoint", icon: "Share2", description: "Enterprise collaboration, document management and information sharing." },
      { name: "Microsoft 365 Administration", icon: "Settings", tag: "Production", description: "Tenant administration, endpoint administration and productivity services." },
    ],
  },
  {
    id: "network",
    title: "Networking & Network Security",
    shortTitle: "Network Security",
    summary:
      "Secure, segmented and resilient networks: next-generation firewalls, SD-WAN, VPN and traffic inspection.",
    icon: "Router",
    accent: "emerald",
    visual: "topology",
    items: [
      { name: "Fortinet FortiGate 61F", icon: "BrickWall", tag: "Production", description: "Firewall administration, security policies, SD-WAN, segmentation and traffic inspection." },
      { name: "Cisco Meraki MX95", icon: "Router", description: "Network security, traffic filtering, firewall rules and enterprise connectivity." },
      { name: "Network Architecture", icon: "Network", description: "Routing, WAN/LAN design, segmentation, DHCP and secure network design." },
      { name: "Firewall Management", icon: "ListChecks", description: "Security policies, access control and network traffic management." },
      { name: "Secure Connectivity", icon: "Lock", tag: "Production", description: "SSL & IPsec VPN for remote users, SD-WAN link redundancy and load balancing." },
      { name: "Wireless & Infrastructure", icon: "Wifi", description: "Enterprise wireless rollouts, access points and large-scale system upgrades." },
    ],
  },
  {
    id: "security",
    title: "Security, Cloud Security & Monitoring",
    shortTitle: "Security",
    summary:
      "Visibility and risk reduction across code, cloud and endpoints — vulnerability management, posture management and threat protection.",
    icon: "ShieldAlert",
    accent: "rose",
    visual: "soc",
    items: [
      { name: "Rapid7", icon: "ScanSearch", description: "Vulnerability management, security visibility and risk assessment." },
      { name: "Wiz Cloud", icon: "Radar", description: "Cloud security posture management, cloud risk visibility and posture assessment." },
      { name: "Wiz Code", icon: "Code", description: "Code and IaC scanning with shift-left security practices." },
      { name: "Microsoft Defender", icon: "Shield", tag: "Production", description: "Threat protection, EDR and centralised security monitoring." },
      { name: "Privileged Access", icon: "UserCheck", description: "Least privilege, admin password rotation, access reviews and EPM evaluation." },
      { name: "Security Governance", icon: "ScrollText", description: "Security controls, vulnerability assessment and risk management." },
    ],
  },
  {
    id: "endpoint",
    title: "Endpoint Management",
    shortTitle: "Endpoints",
    summary:
      "ManageEngine Endpoint Central Cloud — designed, deployed and administered to manage and secure enterprise endpoints at scale.",
    icon: "Laptop",
    accent: "orange",
    visual: "endpoint",
    items: [
      { name: "Patch Management", icon: "RefreshCw", tag: "Production", description: "Automated & manual patching for Windows, macOS and Linux within defined SLAs." },
      { name: "Software Deployment", icon: "PackageCheck", tag: "Production", description: "Automated rollout of Microsoft 365 Apps, Chrome and business-critical software." },
      { name: "OS Deployment", icon: "HardDrive", tag: "Production", description: "Online imaging with zero-touch deployment to minimise user intervention." },
      { name: "Application Control", icon: "Lock", tag: "Production", description: "Application Control Plus, allow-listing, browser security and web filtering." },
      { name: "Endpoint Encryption", icon: "ShieldCheck", tag: "Production", description: "BitLocker full-disk encryption across managed endpoints." },
      { name: "Compliance Reporting", icon: "Activity", tag: "Production", description: "Endpoint compliance monitoring with security and patching reports." },
    ],
  },
];
