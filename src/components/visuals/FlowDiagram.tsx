"use client";

import { useId, useMemo, useState } from "react";
import type { DiagramEdge, DiagramGroup, DiagramNode } from "@/content/types";
import { icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface FlowDiagramProps {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  groups?: DiagramGroup[];
  width?: number;
  height?: number;
  nodeW?: number;
  nodeH?: number;
  /** Stretch positions horizontally (keeps node size) — gives wide diagrams more room. */
  stretchX?: number;
  /** Interactive diagrams show node info on hover / focus. */
  interactive?: boolean;
  onActiveChange?: (node: DiagramNode | null) => void;
  className?: string;
  title?: string;
}

/** Point where the line from the box centre towards (tx, ty) leaves the box. */
function exitPoint(cx: number, cy: number, tx: number, ty: number, hw: number, hh: number) {
  const dx = tx - cx, dy = ty - cy;
  if (dx === 0 && dy === 0) return { x: cx, y: cy };
  const sx = dx !== 0 ? hw / Math.abs(dx) : Infinity;
  const sy = dy !== 0 ? hh / Math.abs(dy) : Infinity;
  const s = Math.min(sx, sy);
  return { x: cx + dx * s, y: cy + dy * s };
}

/**
 * Data-driven SVG architecture diagram. Scales to any width (viewBox), with
 * animated data-flow lines, arrowheads, grouped zones and accessible nodes.
 */
export function FlowDiagram({
  nodes,
  edges,
  groups = [],
  width = 1000,
  height = 560,
  nodeW = 170,
  nodeH = 58,
  stretchX = 1,
  interactive = true,
  onActiveChange,
  className,
  title,
}: FlowDiagramProps) {
  const uid = useId().replace(/:/g, "");
  const [active, setActive] = useState<string | null>(null);
  const placed = useMemo(() => nodes.map((n) => ({ ...n, x: n.x * stretchX })), [nodes, stretchX]);
  const byId = useMemo(() => Object.fromEntries(placed.map((n) => [n.id, n])), [placed]);
  const W = width * stretchX;
  const hw = nodeW / 2, hh = nodeH / 2;

  const setActiveNode = (id: string | null) => {
    if (!interactive) return;
    setActive(id);
    onActiveChange?.(id ? byId[id] : null);
  };

  const connected = (e: DiagramEdge) => active !== null && (e.from === active || e.to === active);

  return (
    <svg
      viewBox={`0 0 ${W} ${height}`}
      className={cn("h-auto w-full select-none", className)}
      role="group"
      aria-label={title}
    >
      <defs>
        <marker id={`arrow-${uid}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--muted)" />
        </marker>
        <marker id={`arrow-on-${uid}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--secondary)" />
        </marker>
      </defs>

      {/* zones */}
      {groups.map((g) => (
        <g key={g.label} data-accent={g.accent}>
          <rect
            x={g.x * stretchX}
            y={g.y}
            width={g.w * stretchX}
            height={g.h}
            rx={18}
            fill="color-mix(in srgb, var(--accent) 5%, transparent)"
            stroke="color-mix(in srgb, var(--accent) 35%, transparent)"
            strokeDasharray="5 6"
          />
          <text x={g.x * stretchX + 14} y={g.y + 22} fontSize={11} fontWeight={600} letterSpacing="0.06em" fill="var(--accent)" style={{ textTransform: "uppercase" }}>
            {g.label}
          </text>
        </g>
      ))}

      {/* edges */}
      {edges.map((e, i) => {
        const a = byId[e.from], b = byId[e.to];
        if (!a || !b) return null;
        const p1 = exitPoint(a.x, a.y, b.x, b.y, hw + 4, hh + 4);
        const p2 = exitPoint(b.x, b.y, a.x, a.y, hw + 6, hh + 6);
        const on = connected(e);
        const dim = active !== null && !on;
        const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
        const labelW = e.label ? e.label.length * 6.1 + 14 : 0;
        return (
          <g key={`${e.from}-${e.to}-${i}`} style={{ opacity: dim ? 0.25 : 1, transition: "opacity .25s" }}>
            <line
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke={on ? "var(--secondary)" : "var(--border-strong)"}
              strokeWidth={on ? 2 : 1.4}
              strokeDasharray={e.dashed ? "5 5" : undefined}
              markerEnd={`url(#${on ? `arrow-on-${uid}` : `arrow-${uid}`})`}
            />
            {!e.dashed && (
              <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="var(--secondary)" strokeWidth={2} strokeLinecap="round" className="edge-flow" opacity={0.85} />
            )}
            {e.label && (
              <g>
                <rect x={mx - labelW / 2} y={my - 10} width={labelW} height={20} rx={10} fill="var(--bg-2)" stroke="var(--border)" />
                <text x={mx} y={my + 4} textAnchor="middle" fontSize={10.5} fill="var(--muted)" fontFamily="var(--font-mono)">
                  {e.label}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* nodes */}
      {placed.map((n) => {
        const Icon = icons[n.icon];
        const isActive = active === n.id;
        const dim = active !== null && !isActive && !edges.some((e) => connected(e) && (e.from === n.id || e.to === n.id));
        return (
          <g
            key={n.id}
            data-accent={n.accent}
            transform={`translate(${n.x - hw}, ${n.y - hh})`}
            tabIndex={interactive ? 0 : -1}
            role={interactive ? "button" : undefined}
            aria-label={interactive ? `${n.label}${n.sub ? ` — ${n.sub}` : ""}. ${n.info}` : undefined}
            onMouseEnter={() => setActiveNode(n.id)}
            onMouseLeave={() => setActiveNode(null)}
            onFocus={() => setActiveNode(n.id)}
            onBlur={() => setActiveNode(null)}
            onClick={() => setActiveNode(isActive ? null : n.id)}
            style={{ opacity: dim ? 0.35 : 1, transition: "opacity .25s", cursor: interactive ? "pointer" : "default", outline: "none" }}
          >
            <rect
              width={nodeW}
              height={nodeH}
              rx={13}
              fill="var(--card)"
              stroke={isActive ? "var(--accent)" : "color-mix(in srgb, var(--accent) 40%, var(--border))"}
              strokeWidth={isActive ? 2 : 1.2}
              style={{ filter: isActive ? "drop-shadow(0 0 14px color-mix(in srgb, var(--accent) 45%, transparent))" : undefined }}
            />
            <rect x={9} y={(nodeH - 30) / 2} width={30} height={30} rx={8} fill="color-mix(in srgb, var(--accent) 15%, transparent)" />
            <Icon x={15} y={(nodeH - 18) / 2} width={18} height={18} strokeWidth={1.8} style={{ color: "var(--accent)" }} />
            <text x={47} y={n.sub ? nodeH / 2 - 3 : nodeH / 2 + 4} fontSize={12.5} fontWeight={600} fill="var(--fg)">
              {n.label}
            </text>
            {n.sub && (
              <text x={47} y={nodeH / 2 + 13} fontSize={10} fill="var(--muted)">
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
