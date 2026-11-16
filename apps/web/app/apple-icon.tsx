import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#2f3dff" }}>
      <svg width="180" height="180" viewBox="0 0 32 32"><path d="M21.5 11.5A5.5 5.5 0 1 0 16 17A5.5 5.5 0 1 1 10.5 22.5" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" /></svg>
    </div>,
    size,
  );
}
