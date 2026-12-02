"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight animated "infrastructure network": drifting nodes, links between
 * nearby nodes and packets travelling along links.
 * - Pauses when off-screen or the tab is hidden.
 * - Draws a single static frame for "reduce motion" users.
 */
export function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0, height = 0, dpr = 1;
    let raf = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999 };

    type Node = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean };
    type Packet = { a: number; b: number; t: number; speed: number };
    let nodes: Node[] = [];
    let packets: Packet[] = [];
    let colors = readColors();

    function readColors() {
      const s = getComputedStyle(document.documentElement);
      const light = document.documentElement.classList.contains("light");
      return {
        primary: s.getPropertyValue("--primary").trim() || "#3b82f6",
        secondary: s.getPropertyValue("--secondary").trim() || "#06b6d4",
        highlight: s.getPropertyValue("--highlight").trim() || "#8b5cf6",
        lineAlpha: light ? 0.16 : 0.2,
        nodeAlpha: light ? 0.55 : 0.75,
      };
    }

    function hexA(hex: string, a: number) {
      const h = hex.replace("#", "");
      const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, Math.max(26, (width * height) / 22000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: i % 9 === 0 ? 2.6 : 1.4 + Math.random() * 0.8,
        hub: i % 9 === 0,
      }));
      packets = [];
    }

    const maxDist = () => Math.min(170, Math.max(110, width / 9));

    function step() {
      const md = maxDist();
      ctx!.clearRect(0, 0, width, height);

      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }
      }

      // links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < md) {
            const near = Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y) < 160;
            const alpha = (1 - d / md) * colors.lineAlpha * (near ? 2.2 : 1);
            ctx!.strokeStyle = hexA(near ? colors.secondary : colors.primary, alpha);
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
            if (!reduced && packets.length < 14 && Math.random() < 0.0009) {
              packets.push({ a: i, b: j, t: 0, speed: 0.006 + Math.random() * 0.01 });
            }
          }
        }
      }

      // packets
      packets = packets.filter((p) => {
        const a = nodes[p.a], b = nodes[p.b];
        if (!a || !b || Math.hypot(a.x - b.x, a.y - b.y) > md) return false;
        p.t += p.speed;
        if (p.t >= 1) return false;
        const x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t;
        const g = ctx!.createRadialGradient(x, y, 0, x, y, 8);
        g.addColorStop(0, hexA(colors.secondary, 0.95));
        g.addColorStop(1, hexA(colors.secondary, 0));
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(x, y, 8, 0, Math.PI * 2);
        ctx!.fill();
        return true;
      });

      // nodes
      for (const n of nodes) {
        ctx!.fillStyle = hexA(n.hub ? colors.highlight : colors.primary, colors.nodeAlpha);
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx!.fill();
        if (n.hub) {
          ctx!.strokeStyle = hexA(colors.highlight, 0.25);
          ctx!.beginPath();
          ctx!.arc(n.x, n.y, n.r + 5, 0, Math.PI * 2);
          ctx!.stroke();
        }
      }
    }

    function loop() {
      step();
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
      else raf = 0;
    }
    const start = () => {
      if (reduced) return step();
      if (!raf) raf = requestAnimationFrame(loop);
    };

    resize();
    start();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) step();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    const onVis = () => !document.hidden && start();
    document.addEventListener("visibilitychange", onVis);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const onTheme = () => {
      colors = readColors();
      if (reduced) step();
    };
    window.addEventListener("themechange", onTheme);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("themechange", onTheme);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />;
}
