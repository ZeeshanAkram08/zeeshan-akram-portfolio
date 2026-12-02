"use client";

import type { DiagramEdge, DiagramGroup, DiagramNode, SkillVisual } from "@/content/types";
import { icons, type IconName } from "@/lib/icons";
import { FlowDiagram } from "./FlowDiagram";

type Mini = { nodes: DiagramNode[]; edges: DiagramEdge[]; groups?: DiagramGroup[] };
const n = (id: string, label: string, sub: string, icon: IconName, accent: DiagramNode["accent"], x: number, y: number): DiagramNode => ({
  id, label, sub, icon, accent, x, y, info: "",
});

const minis: Partial<Record<SkillVisual, Mini>> = {
  azure: {
    groups: [{ label: "VNet", x: 378, y: 8, w: 158, h: 244, accent: "blue" }],
    nodes: [
      n("afd", "Front Door", "WAF · routing", "Waypoints", "blue", 80, 130),
      n("fw", "Azure Firewall", "Central policy", "BrickWall", "rose", 270, 130),
      n("app", "App Service", "Web apps", "Globe", "cyan", 457, 58),
      n("cae", "Container Apps", "Revisions", "Container", "cyan", 457, 132),
      n("vm", "VMs", "Compute", "Server", "purple", 457, 206),
    ],
    edges: [
      { from: "afd", to: "fw" },
      { from: "fw", to: "app" },
      { from: "fw", to: "cae" },
      { from: "fw", to: "vm" },
    ],
  },
  aws: {
    groups: [{ label: "AWS region", x: 190, y: 8, w: 346, h: 244, accent: "amber" }],
    nodes: [
      n("r53", "Route 53", "DNS", "Globe", "amber", 80, 132),
      n("ec2", "EC2 · IIS", "Web tier", "Server", "amber", 275, 132),
      n("rds", "Amazon RDS", "Database", "Database", "blue", 457, 58),
      n("s3", "Amazon S3", "Static content", "Archive", "emerald", 457, 132),
      n("cw", "CloudWatch", "Alarms", "Activity", "rose", 457, 206),
    ],
    edges: [
      { from: "r53", to: "ec2" },
      { from: "ec2", to: "rds" },
      { from: "ec2", to: "s3" },
      { from: "ec2", to: "cw", dashed: true },
    ],
  },
  topology: {
    nodes: [
      n("inet", "Internet", "ISP links", "Globe", "slate", 80, 130),
      n("fw", "FortiGate", "NGFW · SD-WAN", "BrickWall", "emerald", 270, 130),
      n("lan", "Users LAN", "Segmented", "Users", "blue", 457, 55),
      n("srv", "Servers", "Core network", "Server", "purple", 457, 130),
      n("vpn", "VPN users", "SSL / IPsec", "Lock", "cyan", 457, 205),
    ],
    edges: [
      { from: "inet", to: "fw" },
      { from: "fw", to: "lan" },
      { from: "fw", to: "srv" },
      { from: "fw", to: "vpn" },
    ],
  },
  ecosystem: {
    nodes: [
      n("entra", "Entra ID", "Identity core", "Fingerprint", "blue", 270, 130),
      n("intune", "Intune", "Endpoints", "MonitorSmartphone", "purple", 80, 50),
      n("def", "Defender", "Threat protection", "Shield", "rose", 80, 210),
      n("exo", "Exchange", "Mail · DLP", "Mail", "cyan", 460, 50),
      n("spo", "SharePoint", "Collaboration", "Share2", "emerald", 460, 210),
    ],
    edges: [
      { from: "entra", to: "intune" },
      { from: "entra", to: "def" },
      { from: "entra", to: "exo" },
      { from: "entra", to: "spo" },
    ],
  },
};

const pipeline: { label: string; icon: IconName }[] = [
  { label: "Code", icon: "GitBranch" },
  { label: "Build", icon: "Package" },
  { label: "Security Scan", icon: "ScanSearch" },
  { label: "Container Registry", icon: "Boxes" },
  { label: "Deployment", icon: "Rocket" },
  { label: "Monitoring", icon: "Activity" },
];

function PipelineVisual() {
  return (
    <div className="flex h-full flex-col justify-center gap-5 p-2">
      <ol className="grid grid-cols-3 gap-x-2 gap-y-6 sm:grid-cols-6 sm:gap-0" aria-label="CI/CD pipeline stages">
        {pipeline.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <li key={s.label} className="relative flex flex-col items-center text-center">
              {i < pipeline.length - 1 && (
                <span aria-hidden className="absolute left-1/2 top-6 hidden h-px w-full bg-line-strong sm:block">
                  <span className="travel-dot absolute -top-[2.5px] h-[6px] w-[6px] rounded-full bg-secondary shadow-[0_0_10px_var(--secondary)]" style={{ animationDelay: `${i * 0.35}s` }} />
                </span>
              )}
              <span
                data-accent={i === 2 ? "rose" : "cyan"}
                className="accent-soft accent-text accent-border relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border bg-card"
              >
                <Icon size={20} strokeWidth={1.75} aria-hidden />
              </span>
              <span className="mt-2.5 text-[11px] font-medium leading-tight text-fg">{s.label}</span>
              <span className="mt-0.5 font-mono text-[10px] text-subtle">0{i + 1}</span>
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap justify-center gap-2 font-mono text-[10px] text-muted">
        {["OIDC auth", "least privilege", "approval gates", "IaC"].map((t) => (
          <span key={t} className="rounded-full border border-line px-2.5 py-1">{t}</span>
        ))}
      </div>
    </div>
  );
}

function SocVisual() {
  const tiles: { label: string; tool: string; icon: IconName; accent: string }[] = [
    { label: "Vulnerability mgmt", tool: "Rapid7", icon: "ScanSearch", accent: "rose" },
    { label: "Cloud posture", tool: "Wiz Cloud", icon: "Radar", accent: "blue" },
    { label: "Code & IaC", tool: "Wiz Code", icon: "Code", accent: "purple" },
    { label: "Endpoint EDR", tool: "Defender", icon: "Shield", accent: "cyan" },
  ];
  return (
    <div className="grid h-full grid-cols-[auto_1fr] items-center gap-5 p-2">
      <div className="relative hidden h-32 w-32 rounded-full border border-line sm:block" aria-hidden>
        <div className="absolute inset-4 rounded-full border border-line" />
        <div className="absolute inset-9 rounded-full border border-line" />
        <div className="radar-sweep absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,color-mix(in_srgb,var(--secondary)_35%,transparent),transparent_25%)]" />
        <span className="absolute left-[30%] top-[28%] h-1.5 w-1.5 rounded-full bg-rose-400" />
        <span className="absolute left-[62%] top-[58%] h-1.5 w-1.5 rounded-full bg-amber-400" />
        <span className="absolute left-[45%] top-[72%] h-1.5 w-1.5 rounded-full bg-emerald-400" />
      </div>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {tiles.map((t) => {
          const Icon = icons[t.icon];
          return (
            <li key={t.label} data-accent={t.accent} className="flex items-center gap-2.5 rounded-xl border border-line bg-bg-2/60 px-3 py-2.5">
              <Icon size={16} className="accent-text shrink-0" aria-hidden />
              <div className="min-w-0">
                <p className="truncate text-[11.5px] font-medium">{t.label}</p>
                <p className="truncate font-mono text-[10px] text-subtle">{t.tool}</p>
              </div>
              <span className="pulse-dot accent-text ml-auto inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-current" aria-hidden />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function EndpointVisual() {
  const rows = [
    { name: "Windows endpoints", icon: "Laptop" as IconName },
    { name: "macOS endpoints", icon: "MonitorSmartphone" as IconName },
    { name: "Linux servers", icon: "Server" as IconName },
  ];
  const checks = ["Patched", "Encrypted", "Policy"];
  return (
    <div className="flex h-full flex-col justify-center p-2">
      <div className="overflow-hidden rounded-xl border border-line">
        <div className="grid grid-cols-[1.4fr_repeat(3,1fr)] gap-2 border-b border-line bg-bg-2/70 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-subtle">
          <span>Device group</span>
          {checks.map((c) => <span key={c} className="text-center">{c}</span>)}
        </div>
        {rows.map((r, i) => {
          const Icon = icons[r.icon];
          return (
            <div key={r.name} className="grid grid-cols-[1.4fr_repeat(3,1fr)] items-center gap-2 border-b border-line px-3 py-2.5 last:border-0">
              <span className="flex items-center gap-2 text-[11.5px]">
                <Icon size={14} className="text-orange-400" aria-hidden /> {r.name}
              </span>
              {checks.map((c, j) => (
                <span key={c} className="flex justify-center">
                  <span className="relative h-1.5 w-12 overflow-hidden rounded-full bg-line">
                    <span
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-orange-400 to-amber-300"
                      style={{ width: "100%", animation: `loader-bar 1.6s ${0.15 * (i * 3 + j)}s cubic-bezier(.65,0,.35,1) both`, transformOrigin: "left" }}
                    />
                  </span>
                </span>
              ))}
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-center font-mono text-[10px] text-subtle">patch · deploy · encrypt · control · report</p>
    </div>
  );
}

export function SkillVisualView({ visual }: { visual: SkillVisual }) {
  if (visual === "pipeline") return <PipelineVisual />;
  if (visual === "soc") return <SocVisual />;
  if (visual === "endpoint") return <EndpointVisual />;
  const mini = minis[visual];
  if (!mini) return null;
  return (
    <div className="flex h-full items-center justify-center">
      <FlowDiagram {...mini} width={540} height={260} nodeW={150} nodeH={50} interactive={false} title={`${visual} architecture illustration`} />
    </div>
  );
}
