import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, FILL2, SPRING } from "./tokens";
import { fmtWith } from "./size";
import type { ChartPoint } from "./area-chart";

export interface HBarChartProps {
  data: ChartPoint[];
  format?: (v: number) => string;
  prefix?: string;
  suffix?: string;
  label?: string;
  className?: string;
}

/** Ranked horizontal bars. Each grows from the left in a wave; point at one and the rest step back. */
export function HBarChart({ data, format: fmt, prefix, suffix, label = "Bar list", className }: HBarChartProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value));
  return (
    <ul ref={ref} className={className} aria-label={label} onPointerLeave={() => setHot(null)} style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10, width: "100%" }}>
      {data.map((d, i) => (
        <li key={d.label} tabIndex={0} onPointerEnter={() => setHot(i)} onFocus={() => setHot(i)} onBlur={() => setHot(null)} style={{ display: "grid", gap: 6, outline: "none", opacity: hot === null || hot === i ? 1 : 0.4, transition: "opacity .2s" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span>{d.label}</span>
            <span style={{ fontVariantNumeric: "tabular-nums", opacity: 0.7 }}>{format(d.value)}</span>
          </div>
          <div style={{ height: 12, borderRadius: 999, background: FILL2, overflow: "hidden" }}>
            <motion.div initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: inView ? d.value / max : 0 }} transition={reduce ? { duration: 0 } : { ...SPRING.calm, delay: i * 0.07 }} style={{ height: "100%", borderRadius: 999, background: ACCENT, transformOrigin: "left" }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
