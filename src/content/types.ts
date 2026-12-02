/**
 * Shared types for all content files.
 * You normally don't need to edit this file — edit the content files next to it.
 */
import type { IconName } from "@/lib/icons";

export type { IconName };

/** Accent colours available for categories, cards and diagram nodes. */
export type Accent = "blue" | "cyan" | "purple" | "amber" | "emerald" | "rose" | "orange" | "slate";

export interface SocialLink {
  label: string;
  url: string;
  /** Built-in brand glyphs: "linkedin" | "github" | "microsoft-learn" | "email" */
  kind: "linkedin" | "github" | "microsoft-learn" | "email";
}

export interface Profile {
  name: string;
  firstName: string;
  title: string;
  /** Words rotated by the typing animation in the hero. */
  rotatingTitles: string[];
  tagline: string;
  headline: string;
  intro: string;
  supporting: string;
  location: string;
  email: string;
  /** Leave empty ("") to hide the phone number on the website. */
  phone: string;
  /** Path inside /public, e.g. "/images/profile.jpg". Leave "" to show the monogram placeholder. */
  photo: string;
  cvFile: string;
  /** Small status pill in the hero. Only state facts. Set to "" to hide. */
  status: string;
  socials: SocialLink[];
  stats: { value: string; label: string }[];
  about: {
    heading: string;
    paragraphs: string[];
    focusAreas: { label: string; icon: IconName }[];
  };
  seo: { description: string; keywords: string[] };
}

export interface SkillItem {
  name: string;
  description: string;
  icon: IconName;
  /** Optional honest context label, e.g. "Production", "PoC / R&D", "Hands-on". */
  tag?: string;
}

export type SkillVisual = "aws" | "azure" | "pipeline" | "ecosystem" | "topology" | "soc" | "endpoint";

export interface SkillCategory {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  icon: IconName;
  accent: Accent;
  visual: SkillVisual;
  items: SkillItem[];
}

export interface ExperienceWorkstream {
  title: string;
  points: string[];
}

export interface Experience {
  company: string;
  location?: string;
  role: string;
  period: string;
  current?: boolean;
  summary: string;
  workstreams: ExperienceWorkstream[];
  tech: string[];
}

export type ProjectType = "Professional" | "PoC / R&D" | "Platform Engineering" | "Personal" | "Academic";

export interface FlowStep {
  label: string;
  icon: IconName;
}

export interface Project {
  slug: string;
  title: string;
  type: ProjectType;
  /** Where the work was done (shown as a small label). */
  context: string;
  featured?: boolean;
  icon: IconName;
  accent: Accent;
  overview: string;
  problem: string;
  solution: string;
  contributions: string[];
  tech: string[];
  /** Simple left-to-right workflow diagram shown in the project details. */
  flow?: FlowStep[];
  /** Leave "" when there is no public repository. */
  github?: string;
  /** Optional live demo / write-up link. */
  link?: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  sub?: string;
  icon: IconName;
  accent: Accent;
  /** Position on a 1000 x 560 canvas (centre of the node). */
  x: number;
  y: number;
  /** Plain-language explanation shown on hover / focus. */
  info: string;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface DiagramGroup {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  accent: Accent;
}

export interface ArchitectureDiagram {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  takeaways: string[];
  groups?: DiagramGroup[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface Certification {
  name: string;
  issuer: string;
  code?: string;
  kind: "Certification" | "Training";
  icon: IconName;
  accent: Accent;
  /** Only add a real verification URL. Leave "" if you don't have one. */
  verifyUrl?: string;
  verifyLabel?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location?: string;
}

export interface AcademicProject {
  title: string;
  label: string;
  overview: string;
  concepts: { title: string; description: string; icon: IconName }[];
  flow: FlowStep[];
  /** Fill these in when ready — empty lists are hidden on the site. */
  tools: string[];
  results: string[];
}

export interface Principle {
  title: string;
  description: string;
  icon: IconName;
}
