import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Keagan Herman | Software Engineer";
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
          backgroundColor: "#231e11",
          padding: "72px 80px",
          fontFamily: "serif",
        }}
      >
        {/* Top rule */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 40, height: 1, backgroundColor: "#c4573a" }} />
          <span style={{ color: "#c4573a", fontSize: 11, letterSpacing: "0.3em", fontFamily: "monospace" }}>
            PORTFOLIO · GQEBERHA, SA
          </span>
        </div>

        {/* Name */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 900,
              lineHeight: 0.85,
              color: "#f5efd8",
              letterSpacing: "-0.03em",
            }}
          >
            Keagan
          </div>
          <div
            style={{
              fontSize: 96,
              fontWeight: 900,
              lineHeight: 0.85,
              color: "transparent",
              letterSpacing: "-0.03em",
              WebkitTextStroke: "2px rgba(245,239,216,0.6)",
            }}
          >
            Herman
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 22,
              color: "rgba(245,239,216,0.5)",
              fontStyle: "italic",
              letterSpacing: "-0.01em",
            }}
          >
            Full-Stack Software Engineer
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: "0.25em",
              color: "rgba(245,239,216,0.25)",
              fontFamily: "monospace",
            }}
          >
            keagan-herman.vercel.app
          </div>
          <div
            style={{
              fontSize: 11,
              letterSpacing: "0.25em",
              color: "rgba(245,239,216,0.25)",
              fontFamily: "monospace",
            }}
          >
            C# · .NET · TypeScript · REST APIs
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
