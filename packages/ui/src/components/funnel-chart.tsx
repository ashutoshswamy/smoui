import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { corner, SPRING, tone } from "./tokens";
import { fmtWith } from "./size";
import type { ChartPoint } from "./area-chart";

export interface FunnelChartProps {
  /** Steps from widest to narrowest. */
  data: ChartPoint[];
  format?: (v: number) => string;
  prefix?: string;
  suffix?: string;
  label?: string;
  className?: string;
}

/** Conversion funnel. Bars open from the center in a cascade, each with its share of the step before; point at one to lift it. */
export function FunnelChart({ data, format: fmt, prefix, suffix, label = "Funnel", className }: FunnelChartProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);
  const top = data[0].value;
  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${data.map((d) => `${d.label} ${format(d.value)}`).join(", ")}`} onPointerLeave={() => setHot(null)} style={{ display: "grid", gap: 6, width: "100%", maxWidth: 420 }}>
      {data.map((d, i) => (
        <div key={d.label} tabIndex={0} onPointerEnter={() => setHot(i)} onFocus={() => setHot(i)} onBlur={() => setHot(null)} style={{ display: "flex", justifyContent: "center", outline: "none" }}>
          <motion.div
            initial={reduce ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: inView ? Math.max(0.18, d.value / top) : 0, opacity: inView ? (hot === null || hot === i ? 1 : 0.45) : 0, scaleY: hot === i ? 1.06 : 1 }}
            transition={reduce ? { duration: 0 } : { scaleX: { ...SPRING.calm, delay: i * 0.1 }, scaleY: SPRING.pop, opacity: { duration: 0.2 } }}
            style={{ width: "100%", height: 44, borderRadius: corner(14), background: tone(100 - i * (70 / Math.max(1, data.length - 1))), transformOrigin: "50% 50%" }}
          />
        </div>
      ))}
      <ul style={{ listStyle: "none", margin: "6px 0 0", padding: 0, display: "grid", gap: 2 }}>
        {data.map((d, i) => (
          <li key={d.label} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "4px 4px", opacity: hot === null || hot === i ? 1 : 0.45, transition: "opacity .2s" }}>
            <span>{d.label}</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>{format(d.value)} <span style={{ opacity: 0.55 }}>{i === 0 ? "" : `${Math.round((d.value / data[i - 1].value) * 100)}%`}</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
