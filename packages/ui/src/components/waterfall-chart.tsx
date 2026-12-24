import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, corner, INVERSE, NEGATIVE, ON_INVERSE, POSITIVE, SPRING } from "./tokens";
import { fmtWith } from "./size";

export interface WaterfallStep {
  label: string;
  /** Change from the running total. Ignored when `total` is set. */
  value: number;
  /** Draw as a total bar from zero. */
  total?: boolean;
}

export interface WaterfallChartProps {
  data: WaterfallStep[];
  height?: number;
  format?: (value: number) => string;
  prefix?: string;
  suffix?: string;
  label?: string;
  className?: string;
}

/** Steps float on the running total: gains rise, losses drop, totals anchor to the floor. Bars drop in left to right. */
export function WaterfallChart({ data, height = 200, format: fmt, prefix, suffix, label = "Waterfall chart", className }: WaterfallChartProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  let run = 0;
  const bars = data.map((d) => {
    if (d.total) { const b = { lo: 0, hi: d.value, end: d.value }; run = d.value; return b; }
    const from = run; run += d.value;
    return { lo: Math.min(from, run), hi: Math.max(from, run), end: run };
  });
  const max = Math.max(...bars.map((b) => b.hi));

  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${data.map((d, i) => `${d.label} ${d.total ? "total " : d.value >= 0 ? "+" : ""}${format(d.total ? d.value : d.value)} to ${format(bars[i].end)}`).join(", ")}`} onPointerLeave={() => setHover(null)} style={{ display: "flex", gap: 8, width: "100%" }}>
      {data.map((d, i) => {
        const b = bars[i];
        const up = d.value >= 0;
        const color = d.total ? ACCENT : up ? POSITIVE : NEGATIVE;
        return (
          <div key={d.label} tabIndex={0} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} style={{ flex: 1, minWidth: 0, outline: "none" }}>
            <div style={{ position: "relative", height: height + 36, paddingTop: 36 }}>
              <div style={{ position: "relative", height }}>
                <motion.div
                  initial={reduce ? false : { scaleY: 0, opacity: 0 }}
                  animate={{ scaleY: inView ? 1 : 0, opacity: inView ? (hover === null || hover === i ? 1 : 0.3) : 0 }}
                  transition={{ scaleY: { ...SPRING.settle, delay: i * 0.08 }, opacity: { duration: 0.2, delay: hover === null ? i * 0.08 : 0 } }}
                  style={{ position: "absolute", left: 0, right: 0, bottom: `${(b.lo / max) * 100}%`, height: `${((b.hi - b.lo) / max) * 100}%`, minHeight: 3, borderRadius: corner(8), background: color, transformOrigin: d.total || up ? "50% 100%" : "50% 0%" }}
                />
                <AnimatePresence>
                  {hover === i && (
                    <motion.span
                      initial={{ opacity: 0, y: 6, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}
                      transition={{ default: SPRING.pop, opacity: { duration: 0.15 } }}
                      style={{ position: "absolute", left: "50%", bottom: `calc(${(b.hi / max) * 100}% + 8px)`, x: "-50%", padding: "4px 8px", borderRadius: corner(8), background: INVERSE, color: ON_INVERSE, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", pointerEvents: "none", fontVariantNumeric: "tabular-nums" }}
                    >
                      {d.total ? format(d.value) : `${up ? "+" : "−"}${format(Math.abs(d.value))}`}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>
            <div style={{ textAlign: "center", fontSize: 12, marginTop: 8, opacity: hover === i ? 0.9 : 0.5, transition: "opacity .2s", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.label}</div>
          </div>
        );
      })}
    </div>
  );
}
