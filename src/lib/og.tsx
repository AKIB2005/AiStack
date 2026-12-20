import { ImageResponse } from "next/og";

/** Shared design for every link-preview image: AiStack branding on a dark gradient. */
export function ogImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "radial-gradient(900px 500px at 85% -10%, rgba(124,58,237,.55), transparent 60%), radial-gradient(700px 500px at -10% 110%, rgba(59,130,246,.45), transparent 60%), #0b0b10",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="56" height="56" viewBox="0 0 32 32">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3b82f6" />
                <stop offset="1" stopColor="#7c3aed" />
              </linearGradient>
            </defs>
            <rect width="32" height="32" rx="9" fill="url(#g)" />
            <path d="M16 7.5 25 12l-9 4.5L7 12l9-4.5Z" fill="#fff" />
            <path d="m7 16.2 9 4.5 9-4.5" fill="none" stroke="#fff" strokeOpacity=".72" strokeWidth="2" strokeLinecap="round" />
            <path d="m7 20.4 9 4.5 9-4.5" fill="none" stroke="#fff" strokeOpacity=".42" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: -1 }}>AiStack</div>
          <div
            style={{
              marginLeft: 16,
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,.25)",
              fontSize: 24,
              color: "rgba(255,255,255,.85)",
            }}
          >
            {eyebrow}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: title.length > 40 ? 64 : 80, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,.72)", lineHeight: 1.35, maxWidth: 1000 }}>
            {subtitle.length > 150 ? `${subtitle.slice(0, 147)}…` : subtitle}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "rgba(255,255,255,.6)" }}>
          <span>The UI stack for AI agents</span>
          <span>Components · Prompts · Skills · Subagents · Rules</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000" } },
  );
}
