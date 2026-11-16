import { motion, useReducedMotion } from "motion/react";
import { ACCENT, tone } from "./tokens";
import { smooth } from "./size";

export interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  /** Accessible description. */
  label?: string;
  className?: string;
}

/** Tiny trend line. Draws itself when scrolled into view and ends in a dot. */
export function Sparkline({ data, width = 120, height = 36, label = "Trend", className }: SparklineProps) {
  const reduce = useReducedMotion();
  const pad = 4;
  const lo = Math.min(...data), hi = Math.max(...data), span = hi - lo || 1;
  const pts = data.map((v, i) => [pad + (i * (width - 2 * pad)) / Math.max(1, data.length - 1), pad + (1 - (v - lo) / span) * (height - 2 * pad)] as [number, number]);
  const line = smooth(pts, pad, height - pad);
  const end = pts[pts.length - 1];
  return (
    <svg className={className} width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${label}: ${data[0]} to ${data[data.length - 1]}`} style={{ display: "block", overflow: "visible", color: ACCENT }}>
      <motion.path
        d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx={end[0]} cy={end[1]} r="3" fill="currentColor"
        initial={reduce ? false : { scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 520, damping: 16, delay: 0.8 }} style={{ transformOrigin: `${end[0]}px ${end[1]}px` }}
      />
      <circle cx={end[0]} cy={end[1]} r="7" fill={tone(18)} />
    </svg>
  );
}
