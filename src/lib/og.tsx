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
          background: "#faf9f6",
          color: "#1c1b18",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#23529e", letterSpacing: 1 }}>{kicker}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 48 ? 60 : 72, lineHeight: 1.1, letterSpacing: -1 }}>{title}</div>
          {subtitle && (
            <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.35, color: "#5f5c55" }}>{subtitle}</div>
          )}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#8a867d" }}>shubhankar-tiwari.vercel.app</div>
      </div>
    ),
    ogSize,
  );
}
