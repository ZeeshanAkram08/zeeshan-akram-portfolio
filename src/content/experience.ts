/**
 * ============================================================================
 *  EXPERIENCE — newest first. Taken from the CV.
 *  Each job has "workstreams" (groups of bullet points) shown when expanded.
 * ============================================================================
 */
import type { Experience } from "./types";

export const experience: Experience[] = [
  {
    company: "Komatsu Pakistan Soft (Pvt.) Ltd.",
    role: "Infrastructure Support Engineer L3",
    period: "2026 — Present",
    current: true,
    summary:
      "Leading infrastructure modernization, Azure SRE research and enterprise security solution evaluations.",
    workstreams: [
      {
        title: "Application Infrastructure Modernization and Automation with Azure Bicep",
        points: [
          "Designed and provisioned modern Azure application infrastructure using Azure Bicep (Infrastructure as Code), enabling consistent, repeatable and automated deployments.",
          "Developed reusable and parameterized Bicep templates to define and manage Azure resources, improving infrastructure standardization and maintainability.",
          "Automated the provisioning and configuration of application hosting environments, integrating Azure services and their required dependencies.",
          "Implemented Infrastructure as Code practices to streamline environment deployment, minimize manual configuration and maintain consistency across development, staging and production environments.",
          "Integrated Bicep deployments with CI/CD workflows to enable automated infrastructure delivery, version control and reliable deployment management.",
          "Improved infrastructure scalability, operational efficiency and maintainability through declarative deployments and reusable infrastructure components."
        ],
      },
      {
        title: "Legacy Application Modernization & Migration",
        points: [
          "Led the end-to-end modernization of a legacy web application, migrating from Windows Server 2016 + PostgreSQL 11 to Windows Server 2025 + PostgreSQL 18.",
          "Deployed and configured the full-stack application on the modernized environment, including dependencies, database connectivity, services and configuration.",
          "Performed comprehensive post-migration testing and validation, troubleshooting OS, database, application and compatibility issues.",
          "Moved the platform to a supported, current-generation stack, improving maintainability, security posture and long-term sustainability.",
        ],
      },
      {
        title: "Azure SRE — R&D, PoC & Technology Evaluation",
        points: [
          "Researched Azure SRE architecture, core principles, observability, reliability, automation and applicability within Azure environments.",
          "Collaborated with the Development team to deploy an Azure SRE-focused PoC environment for hands-on evaluation.",
          "Assessed SRE practices for reliability, availability, monitoring, incident response, scalability and operational efficiency.",
          "Documented findings and recommendations for potential enterprise adoption.",
        ],
      },
      {
        title: "Solution Evaluation — Delinea Privilege Manager vs. Microsoft EPM",
        points: [
          "Ran a PoC comparing Delinea Privilege Manager and Microsoft Endpoint Privilege Management for enterprise privilege management.",
          "Evaluated local admin management, privilege elevation, application control, policy flexibility and security capabilities.",
          "Performed functional testing across endpoint scenarios to validate elevation, policy enforcement and user experience.",
          "Compared deployment architecture, Microsoft ecosystem integration, licensing models and operational management.",
        ],
      },
    ],
    tech: ["Windows Server 2025", "PostgreSQL 18", "Azure", "Azure SRE", "Microsoft EPM", "Delinea", "Intune"],
  },
  {
    company: "Ayra Engineering Consultant (AEC)",
    location: "Rawalpindi, Pakistan",
    role: "Microsoft 365 Professional",
    period: "2025 — 2026",
    summary:
      "Designed and administered an enterprise Microsoft 365 ecosystem with Zero Trust identity, endpoint hardening, threat protection and secure FortiGate networking.",
    workstreams: [
      {
        title: "Microsoft 365 & Identity",
        points: [
          "Designed, deployed and administered Entra ID, Intune, Exchange Online, Teams, SharePoint Online and Defender for availability, security and compliance.",
          "Architected IAM with custom authentication strengths, MFA enforcement and Conditional Access based on user risk, device compliance, location and app sensitivity.",
          "Implemented RBAC aligned with Zero Trust principles and Joiner-Mover-Leaver identity lifecycle management.",
          "Engineered Exchange Online mail flow (connectors, transport rules), anti-phishing/spam/malware policies, DLP and retention.",
        ],
      },
      {
        title: "Endpoint Management & Threat Protection",
        points: [
          "Deployed Intune compliance and configuration profiles, USB/removable media restrictions, BitLocker encryption and attack surface reduction.",
          "Configured Defender ASR rules, Defender for Endpoint (EDR) and Defender for Office 365 (Safe Links, Safe Attachments, anti-phishing).",
          "Monitored and responded to security incidents through centralized security dashboards.",
          "Strengthened privileged access with secure admin workstations, admin password rotation, access reviews and least privilege.",
        ],
      },
      {
        title: "Windows Autopilot Provisioning",
        points: [
          "Built zero-touch and self-deploying Autopilot profiles with Intune and Entra ID for streamlined onboarding.",
          "Configured Entra (Azure AD) Join and Hybrid Join scenarios aligned with the organizational architecture.",
          "Integrated compliance policies, Conditional Access and security baselines during provisioning for secure-by-default devices.",
          "Managed the device lifecycle — provisioning, reset, reprovisioning and hardware replacement — reducing manual IT effort.",
        ],
      },
      {
        title: "Fortinet Firewall & Network Security",
        points: [
          "Designed, deployed and administered FortiGate FG-61F for secure, stable, high-availability internet connectivity.",
          "Configured WAN/LAN interfaces, network segmentation and DHCP services.",
          "Implemented SD-WAN for intelligent routing, load balancing and link redundancy.",
          "Deployed SSL and IPsec VPN for encrypted remote / WFH access; monitored firewall performance and documented standards.",
        ],
      },
    ],
    tech: ["Entra ID", "Intune", "Windows Autopilot", "Defender for Endpoint", "Defender for Office 365", "Exchange Online", "SharePoint", "FortiGate 61F", "SD-WAN", "IPsec / SSL VPN"],
  },
  {
    company: "Human Focus Technologies",
    location: "Islamabad, Pakistan",
    role: "System Administrator",
    period: "2023 — 2025",
    summary:
      "Owned endpoint management, AWS infrastructure operations and Azure DevOps CI/CD automation.",
    workstreams: [
      {
        title: "ManageEngine Endpoint Central",
        points: [
          "Designed, deployed and administered Endpoint Central Cloud to centrally manage and secure enterprise endpoints.",
          "Implemented automated and manual patch management for Windows, macOS and Linux, remediating vulnerabilities within defined SLAs.",
          "Automated software deployment (Microsoft 365 Apps, Chrome and business software) and zero-touch OS deployment.",
          "Enforced Application Control Plus, browser security, web filtering and automatic removal of unauthorized apps; deployed BitLocker.",
          "Produced compliance, security and patching reports with actionable insights.",
        ],
      },
      {
        title: "AWS Cloud Infrastructure & Operations",
        points: [
          "Designed, deployed and managed dev, test and production environments using EC2, S3, RDS, Route 53, IAM and CloudWatch.",
          "Hosted public web applications on EC2 (Windows Server + IIS) with RDS backends and S3 for static content.",
          "Built dedicated developer environments and isolated RDS databases so teams could build and test without touching production.",
          "Implemented automated EC2/RDS snapshot and backup strategies, least-privilege IAM, and CloudWatch alarms to reduce downtime.",
        ],
      },
      {
        title: "Azure DevOps & CI/CD Automation",
        points: [
          "Designed and maintained Classic and YAML CI/CD pipelines in Azure DevOps.",
          "Built developer-focused pipelines that provision and configure dedicated development environments.",
          "Implemented environment-specific deployments to dev, test and staging with automated and manual approval gates.",
          "Applied pipeline security and version-control best practices, improving release reliability and reducing deployment errors.",
        ],
      },
    ],
    tech: ["ManageEngine Endpoint Central", "AWS EC2", "Amazon RDS", "Amazon S3", "Route 53", "IAM", "CloudWatch", "Azure DevOps", "YAML Pipelines", "IIS"],
  },
  {
    company: "MTBC",
    location: "Bagh, AJK",
    role: "System Support Engineer",
    period: "2022 — 2023",
    summary:
      "Managed and supported enterprise IT infrastructure, servers, virtualization and networking.",
    workstreams: [
      {
        title: "Infrastructure & Support",
        points: [
          "Managed and monitored enterprise IT infrastructure for high availability, performance and operational efficiency.",
          "Installed, configured and maintained Windows Server 2016/2019/2022, enterprise applications and system management tools.",
          "Provided L2 & L3 support, resolving complex system, OS and network issues with minimal disruption.",
          "Implemented security hardening, backup and recovery strategies; supported virtualized environments.",
          "Deployed enterprise networking and wireless infrastructure, including large-scale upgrades and access point rollouts.",
        ],
      },
    ],
    tech: ["Windows Server", "Virtualization", "Backup & Recovery", "Networking", "Wireless"],
  },
];
