import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { registry } from "../../../lib/registry";

export const contentType = "image/png";
export const size = { width: 1200, height: 630 };
/** The image renderer needs static TTF files; it cannot use next/font. */
const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

export const alt = "Animated React component from smoui";
export const generateStaticParams = () => registry.map((c) => ({ slug: c.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = registry.find((e) => e.slug === slug);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0c0e13", color: "#f1f2f5", fontFamily: "DM Sans" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 36 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "Bricolage Grotesque", fontWeight: 600 }}><svg width="48" height="48" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#8b95ff" /><path d="M21.5 11.5A5.5 5.5 0 1 0 16 17A5.5 5.5 0 1 1 10.5 22.5" fill="none" stroke="#0c0e13" strokeWidth="3.4" strokeLinecap="round" /></svg>smoui</span>
        <span style={{ color: "#9aa0b4" }}>{c?.category ?? "Components"}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", fontFamily: "Bricolage Grotesque", fontSize: 124, fontWeight: 600, lineHeight: 1, letterSpacing: -2 }}>{c?.name ?? "Component"}</div>
        <div style={{ display: "flex", fontSize: 34, color: "#9aa0b4" }}>Animated React component. Live demo, install and props.</div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Bricolage Grotesque", data: await font("bricolage-grotesque-600.ttf"), weight: 600 },
        { name: "DM Sans", data: await font("dm-sans-400.ttf"), weight: 400 },
      ],
    },
  );
}
