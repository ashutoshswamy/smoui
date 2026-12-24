import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { corner, FADE_BLUR, FILL3, SPRING, tone } from "./tokens";

export interface RingDatum {
  label: string;
  value: number;
  /** Value that fills the ring. */
  max?: number;
}

export interface RingChartProps {
  rings: RingDatum[];
  size?: number;
  thickness?: number;
  /** Center text when nothing is hovered. */
  center?: { value: string; label: string };
  label?: string;
  className?: string;
}

const TONES = [100, 66, 40, 24];

/** Concentric progress rings. Each sweeps in with a stagger; point at one and the others step back while the center reads its value. */
export function RingChart({ rings, size = 180, thickness = 14, center, label = "Progress rings", className }: RingChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);
  const gap = 5;
  const pct = (r: RingDatum) => Math.min(1, Math.max(0, r.value / (r.max ?? 100)));
  const shown = hot === null ? center ?? { value: `${Math.round((rings.reduce((a, r) => a + pct(r), 0) / rings.length) * 100)}%`, label: "Average" } : { value: `${Math.round(pct(rings[hot]) * 100)}%`, label: rings[hot].label };

  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${rings.map((r) => `${r.label} ${Math.round(pct(r) * 100)}%`).join(", ")}`} onPointerLeave={() => setHot(null)} style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
      <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)", overflow: "visible" }} aria-hidden>
          {rings.map((r, i) => {
            const rad = size / 2 - thickness / 2 - i * (thickness + gap);
            const on = hot === null || hot === i;
            return (
              <g key={r.label} onPointerEnter={() => setHot(i)} style={{ cursor: "pointer" }}>
                <circle cx={size / 2} cy={size / 2} r={rad} fill="none" stroke={FILL3} strokeWidth={thickness} />
                <motion.circle
                  cx={size / 2} cy={size / 2} r={rad} fill="none" pathLength={100} strokeLinecap="round" stroke={tone(TONES[i % TONES.length])}
                  initial={reduce ? false : { strokeDasharray: "0 100" }}
                  animate={{ strokeDasharray: `${inView ? Math.max(0.01, pct(r) * 100) : 0} 100`, strokeWidth: hot === i ? thickness + 3 : thickness, opacity: on ? 1 : 0.35 }}
                  transition={{ strokeDasharray: { type: "spring", stiffness: 60, damping: 17, delay: i * 0.15 }, strokeWidth: SPRING.pop, opacity: { duration: 0.2 } }}
                />
              </g>
            );
          })}
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center", pointerEvents: "none" }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={shown.label} initial={{ opacity: 0, y: 8, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8, filter: "blur(3px)" }} transition={FADE_BLUR}>
              <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>{shown.value}</div>
              <div style={{ fontSize: 12, opacity: 0.6 }}>{shown.label}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 4, minWidth: 130 }}>
        {rings.map((r, i) => (
          <li key={r.label} tabIndex={0} onPointerEnter={() => setHot(i)} onFocus={() => setHot(i)} onBlur={() => setHot(null)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 8px", borderRadius: corner(10), fontSize: 13, outline: "none", opacity: hot === null || hot === i ? 1 : 0.45, transition: "opacity .2s" }}>
            <span aria-hidden style={{ width: 10, height: 10, borderRadius: 999, background: tone(TONES[i % TONES.length]) }} />
            <span style={{ flex: 1 }}>{r.label}</span>
            <span style={{ fontVariantNumeric: "tabular-nums", opacity: 0.7 }}>{Math.round(pct(r) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
