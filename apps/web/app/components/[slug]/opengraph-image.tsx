import { ImageResponse } from "next/og";
import { registry } from "../../../lib/registry";

export const contentType = "image/png";
const size = { width: 1200, height: 630 };

/** One image per component, each with its own alt text instead of a shared label. */
export async function generateImageMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = registry.find((e) => e.slug === slug);
  return [{ id: "card", size, contentType, alt: `${c?.name ?? "smoui"}: animated React component from smoui` }];
}
export const generateStaticParams = () => registry.map((c) => ({ slug: c.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = registry.find((e) => e.slug === slug);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0c0e13", color: "#f1f2f5" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 36, fontWeight: 700 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 14 }}><svg width="48" height="48" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#8b95ff" /><path d="M21.5 11.5A5.5 5.5 0 1 0 16 17A5.5 5.5 0 1 1 10.5 22.5" fill="none" stroke="#0c0e13" strokeWidth="3.4" strokeLinecap="round" /></svg>smoui</span>
        <span style={{ color: "#9aa0b4", fontWeight: 500 }}>{c?.category ?? "Components"}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", fontSize: 124, fontWeight: 700, lineHeight: 1, letterSpacing: -5 }}>{c?.name ?? "Component"}</div>
        <div style={{ display: "flex", fontSize: 34, color: "#9aa0b4" }}>Animated React component. Live demo, install and props.</div>
      </div>
    </div>,
    size,
  );
}
