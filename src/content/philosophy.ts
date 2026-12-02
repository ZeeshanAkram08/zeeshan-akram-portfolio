/**
 * ============================================================================
 *  ENGINEERING PHILOSOPHY — the principles grid.
 * ============================================================================
 */
import type { Principle } from "./types";

export const principles: Principle[] = [
  { title: "Security by Design", icon: "ShieldCheck", description: "Security is part of the architecture from day one — not a layer added after go-live." },
  { title: "Automation First", icon: "Workflow", description: "If it's done twice, it gets automated: pipelines, provisioning, patching and onboarding." },
  { title: "Infrastructure as Code", icon: "FileCode", description: "Environments are versioned, reviewed and reproducible — no snowflake servers." },
  { title: "Reliability & Scalability", icon: "TrendingUp", description: "Design for failure with backups, redundancy and capacity to grow." },
  { title: "Continuous Improvement", icon: "Repeat", description: "Measure, learn and iterate — every incident and release makes the platform better." },
  { title: "Least Privilege Access", icon: "KeyRound", description: "Every user, workload and pipeline gets exactly the access it needs — nothing more." },
  { title: "Monitoring & Observability", icon: "Activity", description: "Logs, metrics and alerts that surface issues before users notice them." },
  { title: "Operational Excellence", icon: "Target", description: "Clear documentation, standards and runbooks that keep operations predictable." },
];
