import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { corner, SPRING } from "./tokens";
import { MeshArt } from "./avatar";
import { hash } from "./mesh";

export interface ParallaxTicketProps {
  title: string;
  subtitle?: string;
  fields?: { label: string; value: string }[];
  /** 0-7, picks the mesh colors. */
  palette?: number;
  /** Shown on the back, next to the barcode. */
  backText?: string;
  className?: string;
}

const W = 300, H = 190;
const TILT = { stiffness: 200, damping: 20 };

/** A ticket that tilts toward the pointer with its layers drifting at different depths. Click or press Enter to flip it over to the barcode. */
export function ParallaxTicket({ title, subtitle, fields = [], palette, backText = "Scan at the gate", className }: ParallaxTicketProps) {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const px = useSpring(useMotionValue(0), TILT);
  const py = useSpring(useMotionValue(0), TILT);
  const flip = useSpring(0, { stiffness: 170, damping: 15 });
  const rotateY = useTransform([px, flip], ([a, f]: number[]) => a * 14 + f);
  const rotateX = useTransform(py, (v) => v * -14);
  const bgX = useTransform(px, (v) => v * -14);
  const bgY = useTransform(py, (v) => v * -14);
  const fx = useTransform(px, (v) => v * 8);
  const fy = useTransform(py, (v) => v * 8);
  const bars = Array.from({ length: 34 }, (_, i) => 2 + (hash(title + i) % 4));

  const toggle = () => { const n = !flipped; setFlipped(n); flip.set(n ? 180 : 0); };
  const face = { position: "absolute", inset: 0, borderRadius: corner(24), overflow: "hidden", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" } as const;

  return (
    <div className={className} style={{ perspective: 900, width: W, height: H, maxWidth: "100%" }}>
      <motion.div
        role="button" tabIndex={0} aria-pressed={flipped} aria-label={`${title} ticket. Press to flip.`}
        onClick={toggle}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }}
        onPointerMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set(((e.clientX - r.left) / r.width - 0.5) * 2);
          py.set(((e.clientY - r.top) / r.height - 0.5) * 2);
        }}
        onPointerLeave={() => { px.set(0); py.set(0); }}
        style={{ width: "100%", height: "100%", position: "relative", transformStyle: "preserve-3d", rotateX, rotateY, cursor: "pointer", outline: "none" }}
      >
        <div style={face}>
          <motion.div style={{ position: "absolute", inset: -16, x: bgX, y: bgY }}><MeshArt palette={palette} seed={title} /></motion.div>
          <motion.div style={{ position: "absolute", inset: 0, padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between", color: "#0b0d12", x: fx, y: fy }}>
            <div>
              <p style={{ margin: 0, fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em" }}>{title}</p>
              {subtitle && <p style={{ margin: "2px 0 0", fontSize: 14, fontWeight: 500, opacity: 0.7 }}>{subtitle}</p>}
            </div>
            <dl style={{ margin: 0, display: "flex", gap: 20 }}>
              {fields.map((f) => (
                <div key={f.label}>
                  <dt style={{ fontSize: 11, fontWeight: 500, opacity: 0.65 }}>{f.label}</dt>
                  <dd style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{f.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
        <div style={{ ...face, transform: "rotateY(180deg)", background: "var(--smoui-surface, color-mix(in srgb, Canvas 90%, CanvasText))", display: "grid", placeItems: "center" }}>
          <div style={{ display: "grid", gap: 12, justifyItems: "center" }}>
            <div aria-hidden style={{ display: "flex", alignItems: "stretch", gap: 2, height: 70 }}>
              {bars.map((w, i) => <span key={i} style={{ width: w, background: "currentColor", borderRadius: 1 }} />)}
            </div>
            <p style={{ margin: 0, fontSize: 13, opacity: 0.6 }}>{backText}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
