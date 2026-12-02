/**
 * ============================================================================
 *  PROFILE — name, titles, intro text, contact details, social links.
 *  Edit the text between the quotes. Save, then rebuild (see README).
 * ============================================================================
 */
import type { Profile } from "./types";

export const profile: Profile = {
  name: "Zeeshan Akram",
  firstName: "Zeeshan",
  title: "Cloud Platform & DevOps Engineer",
  rotatingTitles: [
    "Cloud Platform & DevOps Engineer",
    "Cloud Infrastructure",
    "DevSecOps & Automation",
    "Network Security",
  ],
  tagline: "Cloud Infrastructure | DevSecOps | Automation | Network Security",
  headline: "Engineering secure, scalable and reliable cloud platforms.",
  intro:
    "Building secure, scalable, automated, and resilient cloud infrastructure through modern DevOps practices, cloud engineering, and security-driven operations.",
  supporting:
    "I specialize in cloud platforms, infrastructure automation, CI/CD engineering, DevSecOps, enterprise IT, and network security. Passionate about transforming complex infrastructure requirements into reliable, scalable, and secure technology solutions.",
  location: "Islamabad, Pakistan",
  email: "zeeshanakram430@gmail.com",
  // Phone is hidden by default. Put your number here (e.g. "+92 347 5639008") to show it.
  phone: "",
  // Put your photo at public/images/profile.jpg and change this to "/images/profile.jpg".
  photo: "",
  cvFile: "/cv/Zeeshan_Akram_Resume.pdf",
  status: "Currently · Infrastructure Support Engineer L3 at Komatsu Pakistan Soft",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/zeeshanakram430", kind: "linkedin" },
    { label: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/users/zeeshanakram-430/", kind: "microsoft-learn" },
    // Add your GitHub profile URL to show it everywhere on the site:
    { label: "GitHub", url: "", kind: "github" },
  ],
  stats: [
    { value: "5+", label: "Years in IT infrastructure" },
    { value: "7", label: "Certifications & trainings" },
    { value: "4", label: "Organisations served" },
  ],
  about: {
    heading: "Engineering the Cloud. Securing the Future.",
    paragraphs: [
      "I'm a Cloud Platform & DevOps Engineer with 5+ years of hands-on experience running secure, scalable infrastructure across Microsoft 365, Azure, AWS, ManageEngine and Google Workspace environments.",
      "My work sits where infrastructure, automation and security meet: designing cloud environments, building CI/CD pipelines with approval gates, enforcing Zero Trust identity and endpoint controls, and keeping networks segmented, monitored and resilient.",
      "I care about how the pieces work together — how a firewall policy, a Conditional Access rule, a pipeline permission and an alert all contribute to one reliable platform. That systems view is what I bring to every environment I operate.",
    ],
    focusAreas: [
      { label: "Cloud infrastructure & platform engineering", icon: "CloudCog" },
      { label: "Azure and AWS cloud services", icon: "Cloud" },
      { label: "Infrastructure design & networking", icon: "Network" },
      { label: "DevOps & CI/CD automation", icon: "Workflow" },
      { label: "DevSecOps & cloud security", icon: "ShieldCheck" },
      { label: "Microsoft 365 & enterprise identity", icon: "Fingerprint" },
      { label: "Network security & monitoring", icon: "Radar" },
      { label: "Endpoint management & security ops", icon: "MonitorSmartphone" },
    ],
  },
  seo: {
    description:
      "Zeeshan Akram — Cloud Platform & DevOps Engineer. Azure, AWS, CI/CD, DevSecOps, Microsoft 365, Intune, Entra ID, FortiGate and network security. Engineering secure, scalable and reliable cloud platforms.",
    keywords: [
      "Zeeshan Akram",
      "Cloud Platform Engineer",
      "DevOps Engineer",
      "DevSecOps",
      "Azure",
      "AWS",
      "Azure DevOps",
      "GitHub Actions",
      "Microsoft 365",
      "Intune",
      "Entra ID",
      "FortiGate",
      "Network Security",
      "Islamabad",
    ],
  },
};
