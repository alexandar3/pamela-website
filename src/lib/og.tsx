import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared dark, editorial Open Graph card for every page. */
export function ogImage({ label, title, footer }: { label: string; title: string; footer: string }) {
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
          background:
            "radial-gradient(60% 70% at 80% 20%, rgba(111,130,153,0.35), rgba(11,13,16,0) 70%), #0b0d10",
          color: "#e9edf2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="44" height="44" viewBox="0 0 32 32">
            <circle
              cx="16"
              cy="16"
              r="11"
              fill="none"
              stroke="#c9d2dc"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="53.8 15.3"
              transform="rotate(-110 16 16)"
            />
            <circle cx="12.2" cy="5.7" r="1.6" fill="#e9edf2" />
          </svg>
          <span style={{ fontSize: 34, letterSpacing: "-0.03em" }}>Pamela</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 20, letterSpacing: "0.28em", textTransform: "uppercase", color: "#a9b6c6" }}>
            {label}
          </span>
          <span style={{ marginTop: 22, fontSize: 76, lineHeight: 1.04, letterSpacing: "-0.04em", maxWidth: 980 }}>
            {title}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 22,
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#8f99a8",
          }}
        >
          <span>{footer}</span>
          <span>pamelatech.com</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
