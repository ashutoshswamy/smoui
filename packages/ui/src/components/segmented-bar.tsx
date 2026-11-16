import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { SPRING, tone } from "./tokens";
import type { ChartPoint } from "./area-chart";
import { fmtWith } from "./size";

export interface SegmentedBarProps {
  data: ChartPoint[];
  height?: number;
  format?: (value: number) => string;
  prefix?: string;
  suffix?: string;
  label?: string;
  className?: string;
}

const TONES = [100, 66, 42, 26, 14];

/** One bar split by share, like a storage meter. Segments unfold in turn; point at one and it grows while the others make room. */
export function SegmentedBar({ data, height = 28, format: fmt, prefix, suffix, label = "Segmented bar", className }: SegmentedBarProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const total = data.reduce((a, d) => a + d.value, 0);

  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${data.map((d) => `${d.label} ${format(d.value)}`).join(", ")}`} onPointerLeave={() => setHover(null)} style={{ width: "100%" }}>
      <div style={{ display: "flex", gap: 3, height, borderRadius: height / 2, overflow: "hidden" }}>
        {data.map((d, i) => (
          <motion.span
            key={d.label} tabIndex={0} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
            initial={reduce ? false : { flexGrow: 0, opacity: 0 }}
            animate={{ flexGrow: inView ? d.value * (hover === i ? 1.12 : 1) : 0, opacity: inView ? (hover === null || hover === i ? 1 : 0.35) : 0 }}
            transition={{ flexGrow: { ...SPRING.settle, delay: hover === null ? i * 0.09 : 0 }, opacity: { duration: 0.2 } }}
            style={{ flexBasis: 0, minWidth: 0, background: tone(TONES[i % TONES.length]), outline: "none" }}
          />
        ))}
      </div>
      <ul style={{ margin: "14px 0 0", padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: "10px 16px" }}>
        {data.map((d, i) => (
          <li key={d.label} onPointerEnter={() => setHover(i)} style={{ fontSize: 13, opacity: hover === null || hover === i ? 1 : 0.45, transition: "opacity .2s" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><i aria-hidden style={{ width: 10, height: 10, borderRadius: 4, background: tone(TONES[i % TONES.length]) }} />{d.label}</span>
            <span style={{ display: "block", marginTop: 2, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{format(d.value)} <span style={{ fontWeight: 400, opacity: 0.55 }}>{Math.round((d.value / total) * 100)}%</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
