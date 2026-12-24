import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { corner, INVERSE, ON_INVERSE, SPRING, tone } from "./tokens";
import { fmtWith } from "./size";

export interface StackedBarChartProps {
  /** One column per entry; `parts` lines up with `series`. */
  data: { label: string; parts: number[] }[];
  series: string[];
  height?: number;
  format?: (value: number) => string;
  prefix?: string;
  suffix?: string;
  label?: string;
  className?: string;
}

const TONES = [100, 62, 36, 20];

/** Stacked columns that rise in a wave. Point at a column and the others step back while a card breaks down its parts. */
export function StackedBarChart({ data, series, height = 180, format: fmt, prefix, suffix, label = "Stacked bar chart", className }: StackedBarChartProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const sums = data.map((d) => d.parts.reduce((a, b) => a + b, 0));
  const max = Math.max(...sums);

  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${data.map((d, i) => `${d.label} ${format(sums[i])}`).join(", ")}`} onPointerLeave={() => setHover(null)} style={{ width: "100%" }}>
      <div style={{ display: "flex", gap: 8 }}>
        {data.map((d, i) => (
          <div key={d.label} tabIndex={0} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} style={{ flex: 1, minWidth: 0, outline: "none" }}>
            <div style={{ position: "relative", height: height + 8, display: "flex", alignItems: "flex-end" }}>
              <motion.div
                initial={reduce ? false : { scaleY: 0 }}
                animate={{ scaleY: inView ? 1 : 0, opacity: hover === null || hover === i ? 1 : 0.3 }}
                transition={{ scaleY: { ...SPRING.settle, delay: i * 0.06 }, opacity: { duration: 0.2 } }}
                style={{ width: "100%", height: (sums[i] / max) * height, display: "flex", flexDirection: "column-reverse", gap: 2, transformOrigin: "50% 100%" }}
              >
                {d.parts.map((p, k) => (
                  <span key={k} style={{ flex: p, minHeight: 0, background: tone(TONES[k % TONES.length]), borderRadius: k === d.parts.length - 1 ? `${corner(10)} ${corner(10)} 4px 4px` : 4 }} />
                ))}
              </motion.div>
              <AnimatePresence>
                {hover === i && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.1 } }}
                    transition={{ default: SPRING.pop, opacity: { duration: 0.15 } }}
                    style={{ position: "absolute", left: "50%", bottom: (sums[i] / max) * height + 14, x: "-50%", zIndex: 2, padding: "8px 10px", borderRadius: corner(12), background: INVERSE, color: ON_INVERSE, fontSize: 12, whiteSpace: "nowrap", pointerEvents: "none", display: "grid", gap: 3 }}
                  >
                    <b style={{ fontVariantNumeric: "tabular-nums" }}>{d.label} · {format(sums[i])}</b>
                    {d.parts.map((p, k) => (
                      <span key={k} style={{ display: "flex", alignItems: "center", gap: 6, opacity: 0.85, fontVariantNumeric: "tabular-nums" }}>
                        <i style={{ width: 8, height: 8, borderRadius: 3, background: tone(TONES[k % TONES.length]) }} />{series[k]} {format(p)}
                      </span>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div style={{ textAlign: "center", fontSize: 12, marginTop: 6, opacity: hover === i ? 0.9 : 0.5, transition: "opacity .2s" }}>{d.label}</div>
          </div>
        ))}
      </div>
      <ul style={{ margin: "14px 0 0", padding: 0, listStyle: "none", display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", fontSize: 12.5 }}>
        {series.map((s, k) => (
          <li key={s} style={{ display: "flex", alignItems: "center", gap: 6, opacity: 0.8 }}>
            <i aria-hidden style={{ width: 10, height: 10, borderRadius: 4, background: tone(TONES[k % TONES.length]) }} />{s}
          </li>
        ))}
      </ul>
    </div>
  );
}
