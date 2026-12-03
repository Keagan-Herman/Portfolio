import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#231e11", borderRadius: "22%" }}>
        <svg width="82%" height="82%" viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="19" fill="none" stroke="#b69a67" strokeWidth="1.5" />
          <path d="M22 7 L24.5 19.5 L37 22 L24.5 24.5 L22 37 L19.5 24.5 L7 22 L19.5 19.5 Z" fill="#dcc89a" />
        </svg>
      </div>
    ),
    size,
  );
}
