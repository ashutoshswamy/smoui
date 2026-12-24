import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { corner, FADE_BLUR, SPRING, tone } from "./tokens";
import type { ChartPoint } from "./area-chart";
import { fmtWith } from "./size";

export interface DonutChartProps {
  data: ChartPoint[];
  size?: number;
  /** Ring thickness in px. */
  thickness?: number;
  format?: (value: number) => string;
  /** Serializable alternative to `format`. */
  prefix?: string;
  suffix?: string;
  /** Caption under the total in the center. */
  totalLabel?: string;
  label?: string;
  className?: string;
}

const TONES = [100, 66, 42, 26, 14];

/** Ring that sweeps in segment by segment. Hover a segment or its legend row and it swells while the center swaps to its value. */
export function DonutChart({ data, size = 168, thickness = 18, format: fmt, prefix, suffix, totalLabel = "Total", label = "Donut chart", className }: DonutChartProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const total = data.reduce((a, d) => a + d.value, 0);
  const r = (size - thickness - 8) / 2;
  const gap = 1.4;
  let acc = 0;
  const segs = data.map((d, i) => {
    const pct = (d.value / total) * 100;
    const s = { start: acc, len: Math.max(0, pct - gap), i, pct };
    acc += pct;
    return s;
  });
  const shown = hover === null ? { l: totalLabel, v: format(total) } : { l: data[hover].label, v: format(data[hover].value) };

  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${data.map((d) => `${d.label} ${format(d.value)}`).join(", ")}`} style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", justifyContent: "center" }} onPointerLeave={() => setHover(null)}>
      <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(-90deg)", overflow: "visible" }} aria-hidden>
          {segs.map((s) => (
            <motion.circle
              key={s.i} cx={size / 2} cy={size / 2} r={r} fill="none" pathLength={100}
              stroke={tone(TONES[s.i % TONES.length])}
              strokeDashoffset={-s.start}
              initial={reduce ? false : { strokeDasharray: "0 100" }}
              animate={{
                strokeDasharray: `${inView ? s.len : 0} 100`,
                strokeWidth: hover === s.i ? thickness + 6 : thickness,
                opacity: hover === null || hover === s.i ? 1 : 0.35,
              }}
              transition={{ strokeDasharray: { type: "spring", stiffness: 70, damping: 18, delay: s.i * 0.12 }, strokeWidth: SPRING.pop, opacity: { duration: 0.2 } }}
              onPointerEnter={() => setHover(s.i)}
              style={{ cursor: "pointer", pointerEvents: "stroke" }}
            />
          ))}
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center", pointerEvents: "none" }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={shown.l} initial={{ opacity: 0, y: 8, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8, filter: "blur(3px)" }} transition={FADE_BLUR}>
              <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>{shown.v}</div>
              <div style={{ fontSize: 12, opacity: 0.6 }}>{shown.l}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 4, minWidth: 140 }}>
        {data.map((d, i) => (
          <li key={d.label} tabIndex={0} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
            style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 8px", borderRadius: corner(10), fontSize: 13, cursor: "default", outline: "none", opacity: hover === null || hover === i ? 1 : 0.45, transition: "opacity .2s" }}>
            <span aria-hidden style={{ width: 10, height: 10, borderRadius: 4, background: tone(TONES[i % TONES.length]) }} />
            <span style={{ flex: 1 }}>{d.label}</span>
            <span style={{ fontVariantNumeric: "tabular-nums", opacity: 0.7 }}>{Math.round((d.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
