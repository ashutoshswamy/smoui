import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { corner, FADE_BLUR, FILL1, SPRING, tone } from "./tokens";
import { fmtWith } from "./size";

export interface RadialBarRow {
  label: string;
  value: number;
  max?: number;
}

export interface RadialBarChartProps {
  data: RadialBarRow[];
  size?: number;
  format?: (value: number) => string;
  prefix?: string;
  suffix?: string;
  label?: string;
  className?: string;
}

const TONES = [100, 66, 42, 26];

/** Concentric tracks, one per row, each sweeping to its value. Point at a row and its track swells while the center reads it out. */
export function RadialBarChart({ data, size = 200, format: fmt, prefix, suffix = "%", label = "Radial bar chart", className }: RadialBarChartProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const t = Math.min(16, size / (data.length * 2 + 4));
  const gap = 5;

  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${data.map((d) => `${d.label} ${format(d.value)}`).join(", ")}`} onPointerLeave={() => setHover(null)} style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
      <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)", overflow: "visible" }} aria-hidden>
          {data.map((d, i) => {
            const r = size / 2 - t / 2 - 2 - i * (t + gap);
            const w = hover === i ? t + 4 : t;
            return (
              <g key={d.label}>
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={FILL1} strokeWidth={t} />
                <motion.circle
                  cx={size / 2} cy={size / 2} r={r} fill="none" stroke={tone(TONES[i % TONES.length])} strokeLinecap="round" pathLength={100}
                  initial={reduce ? false : { strokeDasharray: "0 100" }}
                  animate={{ strokeDasharray: `${inView ? Math.min(100, (d.value / (d.max ?? 100)) * 100) : 0} 100`, strokeWidth: w, opacity: hover === null || hover === i ? 1 : 0.35 }}
                  transition={{ strokeDasharray: { type: "spring", stiffness: 60, damping: 18, delay: i * 0.12 }, strokeWidth: SPRING.pop, opacity: { duration: 0.2 } }}
                  onPointerEnter={() => setHover(i)} style={{ cursor: "pointer", pointerEvents: "stroke" }}
                />
              </g>
            );
          })}
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center", pointerEvents: "none" }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={hover ?? "all"} initial={{ opacity: 0, y: 6, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -6, filter: "blur(3px)" }} transition={FADE_BLUR}>
              {hover === null ? <div style={{ fontSize: 12, opacity: 0.55 }}>{data.length} goals</div> : (
                <><div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>{format(data[hover].value)}</div><div style={{ fontSize: 12, opacity: 0.6 }}>{data[hover].label}</div></>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 4, minWidth: 130 }}>
        {data.map((d, i) => (
          <li key={d.label} tabIndex={0} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 8px", borderRadius: corner(10), fontSize: 13, outline: "none", opacity: hover === null || hover === i ? 1 : 0.45, transition: "opacity .2s" }}>
            <span aria-hidden style={{ width: 10, height: 10, borderRadius: 4, background: tone(TONES[i % TONES.length]) }} />
            <span style={{ flex: 1 }}>{d.label}</span>
            <span style={{ fontVariantNumeric: "tabular-nums", opacity: 0.7 }}>{format(d.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
