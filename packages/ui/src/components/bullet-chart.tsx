import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, corner, FILL1, INK, SPRING } from "./tokens";
import { fmtWith } from "./size";

export interface BulletRow {
  label: string;
  value: number;
  target: number;
  max?: number;
}

export interface BulletChartProps {
  data: BulletRow[];
  format?: (value: number) => string;
  prefix?: string;
  suffix?: string;
  label?: string;
  className?: string;
}

/** Progress against a goal. The bar fills on a spring and a tick marks the target; rows that beat it turn solid. */
export function BulletChart({ data, format: fmt, prefix, suffix, label = "Bullet chart", className }: BulletChartProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${data.map((d) => `${d.label} ${format(d.value)} of ${format(d.target)}`).join(", ")}`} onPointerLeave={() => setHover(null)} style={{ display: "grid", gap: 14, width: "100%" }}>
      {data.map((d, i) => {
        const max = d.max ?? Math.max(d.value, d.target) * 1.15;
        const hit = d.value >= d.target;
        return (
          <div key={d.label} tabIndex={0} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} style={{ outline: "none", opacity: hover === null || hover === i ? 1 : 0.4, transition: "opacity .2s" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
              <span style={{ fontWeight: 500 }}>{d.label}</span>
              <span style={{ fontVariantNumeric: "tabular-nums", opacity: 0.7 }}>{format(d.value)} <span style={{ opacity: 0.6 }}>/ {format(d.target)}</span></span>
            </div>
            <div style={{ position: "relative", height: 22, borderRadius: corner(11), background: FILL1 }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: corner(11), overflow: "hidden" }}>
                <motion.div
                  initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: inView ? d.value / max : 0 }}
                  transition={{ ...SPRING.settle, delay: i * 0.08 }}
                  style={{ width: "100%", height: "100%", borderRadius: corner(11), background: ACCENT, transformOrigin: "0 50%", opacity: hit ? 1 : 0.5 }}
                />
              </div>
              <motion.span
                aria-hidden initial={reduce ? false : { opacity: 0, scaleY: 0 }} animate={{ opacity: inView ? 1 : 0, scaleY: inView ? 1 : 0 }}
                transition={{ ...SPRING.pop, delay: 0.25 + i * 0.08 }}
                style={{ position: "absolute", left: `${(d.target / max) * 100}%`, top: -4, bottom: -4, width: 3, marginLeft: -1.5, borderRadius: 2, background: INK }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
