import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

export function ogImage({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#06080e",
          backgroundImage: "radial-gradient(circle at 10% 0%, #0d3b2a 0%, #06080e 45%)",
          color: "#f1f5f9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#00ff9d", letterSpacing: 3 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#00ff9d" }} />
          {kicker.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 48 ? 62 : 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.35, color: "#94a3b8" }}>{subtitle}</div>
          )}
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#64748b", fontFamily: "monospace" }}>
          shubhankar-tiwari.vercel.app
        </div>
      </div>
    ),
    ogSize,
  );
}
