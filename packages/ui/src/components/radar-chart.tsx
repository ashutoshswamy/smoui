import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, FADE_BLUR, FILL2, FILL3, SPRING, tone } from "./tokens";

export interface RadarDatum {
  label: string;
  value: number;
}

export interface RadarChartProps {
  data: RadarDatum[];
  /** Value at the outer ring. */
  max?: number;
  size?: number;
  label?: string;
  className?: string;
}

/** Radar chart. The shape grows from the center on a spring; point at an axis and its vertex swells while the center reads the value. */
export function RadarChart({ data, max = 100, size = 240, label = "Radar chart", className }: RadarChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);
  const n = data.length, c = size / 2, R = c - 38;
  const pt = (i: number, k: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [c + Math.cos(a) * R * k, c + Math.sin(a) * R * k] as const;
  };
  const poly = (k: (i: number) => number) => data.map((_, i) => pt(i, k(i)).join(",")).join(" ");
  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${data.map((d) => `${d.label} ${d.value}`).join(", ")}`} onPointerLeave={() => setHot(null)} style={{ position: "relative", width: size, height: size, color: ACCENT }}>
      <svg width={size} height={size} style={{ overflow: "visible" }} aria-hidden>
        {[0.25, 0.5, 0.75, 1].map((k) => <polygon key={k} points={poly(() => k)} fill={k === 1 ? FILL2 : "none"} stroke={FILL3} strokeWidth="1" />)}
        {data.map((_, i) => <line key={i} x1={c} y1={c} x2={pt(i, 1)[0]} y2={pt(i, 1)[1]} stroke={FILL3} strokeWidth="1" />)}
        <motion.g initial={reduce ? false : { scale: 0, opacity: 0 }} animate={{ scale: inView ? 1 : 0, opacity: inView ? 1 : 0 }} transition={reduce ? { duration: 0 } : { scale: { type: "spring", stiffness: 90, damping: 14 }, opacity: { duration: 0.3 } }} style={{ transformOrigin: `${c}px ${c}px` }}>
          <polygon points={poly((i) => Math.min(1, data[i].value / max))} fill={tone(26)} stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          {data.map((d, i) => {
            const [x, y] = pt(i, Math.min(1, d.value / max));
            return <motion.circle key={d.label} cx={x} cy={y} initial={false} animate={{ r: hot === i ? 7 : 4 }} transition={SPRING.pop} fill="currentColor" />;
          })}
        </motion.g>
        {data.map((d, i) => {
          const [x, y] = pt(i, 1.2);
          return (
            <g key={d.label} onPointerEnter={() => setHot(i)} style={{ cursor: "default" }}>
              <circle cx={x} cy={y} r="22" fill="transparent" />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="12" fill="currentColor" style={{ color: "var(--smoui-ink, CanvasText)", opacity: hot === null || hot === i ? 0.85 : 0.4, transition: "opacity .2s" }}>{d.label}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: c - 30, top: c - 18, width: 60, textAlign: "center", pointerEvents: "none", color: "var(--smoui-ink, CanvasText)" }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={hot ?? "none"} initial={{ opacity: 0, filter: "blur(3px)" }} animate={{ opacity: hot === null ? 0 : 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={FADE_BLUR}>
            <div style={{ fontSize: 20, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{hot === null ? "" : data[hot].value}</div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
