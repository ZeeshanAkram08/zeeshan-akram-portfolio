/**
 * ============================================================================
 *  CERTIFICATIONS & TRAINING
 *  - Only add real verification links ("verifyUrl"). Leave "" if you don't have one.
 *  - Microsoft certifications link to your public Microsoft Learn profile.
 *  - TODO: add the issuer of "Advanced Cyber Security Threats & Governance"
 *    and Credly / Fortinet / AWS verification links when you have them.
 * ============================================================================
 */
import type { Certification } from "./types";

const MS_LEARN = "https://learn.microsoft.com/en-us/users/zeeshanakram-430/";

export const certifications: Certification[] = [
  {
    name: "Microsoft 365 Certified: Administrator Expert",
    issuer: "Microsoft",
    code: "MS-102",
    kind: "Certification",
    icon: "Award",
    accent: "purple",
    verifyUrl: MS_LEARN,
    verifyLabel: "Microsoft Learn profile",
  },
  {
    name: "Microsoft 365 Certified: Endpoint Administrator Associate",
    issuer: "Microsoft",
    code: "MD-102",
    kind: "Certification",
    icon: "BadgeCheck",
    accent: "blue",
    verifyUrl: MS_LEARN,
    verifyLabel: "Microsoft Learn profile",
  },
  {
    name: "AWS Certified SysOps Administrator – Associate",
    issuer: "Amazon Web Services",
    kind: "Certification",
    icon: "CloudCog",
    accent: "amber",
    verifyUrl: "",
  },
  {
    name: "FortiGate 7.4 Administrator",
    issuer: "Fortinet",
    kind: "Certification",
    icon: "BrickWall",
    accent: "rose",
    verifyUrl: "",
  },
  {
    name: "Advanced Cyber Security Threats & Governance",
    issuer: "Professional training",
    kind: "Training",
    icon: "ShieldAlert",
    accent: "emerald",
    verifyUrl: "",
  },
  {
    name: "CCNA",
    issuer: "Cisco",
    kind: "Training",
    icon: "Router",
    accent: "cyan",
    verifyUrl: "",
  },
  {
    name: "MCSE",
    issuer: "Microsoft",
    kind: "Training",
    icon: "Server",
    accent: "blue",
    verifyUrl: "",
  },
];
