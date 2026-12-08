import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

// The chrome wordmark, inlined so the image renders at build time (static export).
const LOGO = `data:image/png;base64,${readFileSync(
  path.join(process.cwd(), "public", "brand", "pamela-ai-logo.png"),
).toString("base64")}`;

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
        <div style={{ display: "flex" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} width={371} height={56} alt="Pamela AI" />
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
