import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, corner, FADE_BLUR, INVERSE, ON_INVERSE, SPRING } from "./tokens";
import type { ChartPoint } from "./area-chart";
import { fmtWith } from "./size";

export interface BarChartProps {
  data: ChartPoint[];
  height?: number;
  format?: (value: number) => string;
  /** Serializable alternative to `format`. */
  prefix?: string;
  suffix?: string;
  /** Bar that holds the highlight until you hover another. Defaults to the tallest. */
  highlight?: number;
  label?: string;
  className?: string;
}

/** Bars grow from the baseline in a wave. The pointed-at bar lights up, the rest step back, and its value pops above it. */
export function BarChart({ data, height = 180, format: fmt, prefix, suffix, highlight, label = "Bar chart", className }: BarChartProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const max = Math.max(...data.map((d) => d.value));
  const def = highlight ?? data.findIndex((d) => d.value === max);
  const [hover, setHover] = useState<number | null>(null);
  const on = hover ?? def;

  return (
    <div
      ref={ref}
      className={className}
      role="img"
      aria-label={`${label}: ${data.map((d) => `${d.label} ${format(d.value)}`).join(", ")}`}
      onPointerLeave={() => setHover(null)}
      style={{ display: "flex", gap: 8, alignItems: "stretch", width: "100%" }}
    >
      {data.map((d, i) => (
        <div
          key={d.label}
          tabIndex={0}
          onPointerEnter={() => setHover(i)}
          onFocus={() => setHover(i)}
          onBlur={() => setHover(null)}
          style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 8, outline: "none" }}
        >
          <div style={{ position: "relative", height: height + 36, paddingTop: 36, display: "flex", alignItems: "flex-end" }}>
            <motion.div
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: inView ? 1 : 0, opacity: on === i ? 1 : 0.28 }}
              transition={{ scaleY: { ...SPRING.settle, delay: i * 0.05 }, opacity: { duration: 0.2 } }}
              style={{ width: "100%", height: `${(d.value / max) * height}px`, borderRadius: `${corner(10)} ${corner(10)} ${corner(6)} ${corner(6)}`, background: ACCENT, transformOrigin: "50% 100%" }}
            />
            <AnimatePresence>
              {on === i && (
                <motion.span
                  initial={{ opacity: 0, y: 6, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 4, scale: 0.85, transition: { duration: 0.1 } }}
                  transition={{ default: SPRING.pop, opacity: { duration: 0.15 } }}
                  style={{ position: "absolute", left: "50%", bottom: (d.value / max) * height + 8, x: "-50%", padding: "4px 8px", borderRadius: corner(8), background: INVERSE, color: ON_INVERSE, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums", pointerEvents: "none" }}
                >
                  {format(d.value)}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <span style={{ textAlign: "center", fontSize: 12, opacity: on === i ? 0.9 : 0.5, transition: "opacity .2s", whiteSpace: "nowrap" }}>{d.label}</span>
        </div>
      ))}
    </div>
  );
}
