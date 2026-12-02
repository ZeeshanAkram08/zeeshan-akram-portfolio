import { ImageResponse } from "next/og";
import { profile } from "@/content";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 15% 10%, rgba(59,130,246,0.35), transparent 45%), radial-gradient(circle at 90% 30%, rgba(139,92,246,0.25), transparent 40%), #080B14",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "linear-gradient(135deg,#3B82F6,#06B6D4,#8B5CF6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            ZA
          </div>
          <div style={{ fontSize: 24, color: "#94A3B8", letterSpacing: 4 }}>PORTFOLIO</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{profile.name.toUpperCase()}</div>
          <div style={{ fontSize: 40, marginTop: 20, color: "#06B6D4" }}>{profile.title}</div>
          <div style={{ fontSize: 26, marginTop: 18, color: "#94A3B8" }}>{profile.tagline}</div>
        </div>
        <div style={{ fontSize: 24, color: "#CBD5E1" }}>{profile.headline}</div>
      </div>
    ),
    size,
  );
}
