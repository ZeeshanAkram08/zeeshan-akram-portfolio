/**
 * Central export for all website content.
 * To change what's on the site, edit the individual files in this folder.
 */
export { profile } from "./profile";
export { skillCategories } from "./skills";
export { experience } from "./experience";
export { projects } from "./projects";
export { architectureDiagrams } from "./architecture";
export { certifications } from "./certifications";
export { education, finalYearProject } from "./education";
export { principles } from "./philosophy";

/** Navigation — the href must match a section id. */
export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;
