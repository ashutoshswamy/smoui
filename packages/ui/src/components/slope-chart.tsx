import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, INK, NEGATIVE, SPRING } from "./tokens";
import { fmtWith, useWidth } from "./size";

export interface SlopeRow {
  label: string;
  from: number;
  to: number;
}

export interface SlopeChartProps {
  data: SlopeRow[];
  fromLabel?: string;
  toLabel?: string;
  height?: number;
  format?: (value: number) => string;
  prefix?: string;
  suffix?: string;
  className?: string;
}

const GL = 128, GR = 64;

/** Spreads labels that would overlap, keeping their order, so every name stays readable. */
function relax(ys: number[], gap: number, hi: number) {
  const idx = ys.map((_, i) => i).sort((a, b) => ys[a] - ys[b]), out = ys.slice();
  idx.forEach((i, k) => { if (k) out[i] = Math.max(ys[i], out[idx[k - 1]] + gap); });
  const over = out[idx[idx.length - 1]] - hi;
  if (over > 0) for (let k = idx.length - 1; k >= 0; k--) { out[idx[k]] = Math.min(out[idx[k]], hi - (idx.length - 1 - k) * gap); }
  return out;
}

/** Before and after for several things at once. Each line runs from its old value to its new one, so the steep ones are the ones that moved. Point at a line and the rest step back. */
export function SlopeChart({ data, fromLabel = "Before", toLabel = "After", height = 280, format: f, prefix, suffix, className }: SlopeChartProps) {
  const [ref, W] = useWidth<HTMLDivElement>(420);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);
  const format = fmtWith(f, prefix, suffix);
  const lo = Math.min(...data.flatMap((d) => [d.from, d.to])), hi = Math.max(...data.flatMap((d) => [d.from, d.to])), span = hi - lo || 1;
  const T = 30, B = 10, y = (v: number) => T + (1 - (v - lo) / span) * (height - T - B);
  const yl = relax(data.map((d) => y(d.from)), 17, height - B + 4), yr = relax(data.map((d) => y(d.to)), 17, height - B + 4);
  const x0 = GL, x1 = Math.max(x0 + 40, W - GR);
  return (
    <div ref={ref} className={className} onPointerLeave={() => setHot(null)} style={{ width: "100%" }}>
      <svg width={W} height={height} viewBox={`0 0 ${W} ${height}`} role="img" aria-label={`${fromLabel} to ${toLabel}: ${data.map((d) => `${d.label} ${format(d.from)} to ${format(d.to)}`).join(", ")}`} style={{ display: "block", overflow: "visible" }}>
        <text x={x0} y={12} textAnchor="middle" fontSize="12" fontWeight="600" fill={INK} opacity="0.7">{fromLabel}</text>
        <text x={x1} y={12} textAnchor="middle" fontSize="12" fontWeight="600" fill={INK} opacity="0.7">{toLabel}</text>
        {data.map((d, i) => {
          const up = d.to >= d.from, col = up ? ACCENT : NEGATIVE, on = hot === null || hot === i, ya = y(d.from), yb = y(d.to);
          return (
            <motion.g key={d.label} onPointerEnter={() => setHot(i)} initial={false} animate={{ opacity: on ? 1 : 0.2 }} transition={{ duration: 0.18 }} style={{ color: col, cursor: "default" }}>
              <motion.path d={`M${x0},${ya}L${x1},${yb}`} fill="none" stroke="currentColor" strokeWidth={hot === i ? 3.5 : 2.5} strokeLinecap="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: inView ? 1 : 0 }} transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }} />
              <motion.circle cx={x0} cy={ya} r={hot === i ? 5.5 : 4} fill="currentColor" initial={reduce ? false : { scale: 0 }} animate={{ scale: inView ? 1 : 0 }} transition={{ ...SPRING.pop, delay: i * 0.06 }} style={{ transformOrigin: `${x0}px ${ya}px` }} />
              <motion.circle cx={x1} cy={yb} r={hot === i ? 5.5 : 4} fill="currentColor" initial={reduce ? false : { scale: 0 }} animate={{ scale: inView ? 1 : 0 }} transition={{ ...SPRING.pop, delay: 0.5 + i * 0.06 }} style={{ transformOrigin: `${x1}px ${yb}px` }} />
              <text x={x0 - 14} y={yl[i] + 4} textAnchor="end" fontSize="12" fill={INK}><tspan fontWeight={hot === i ? 700 : 500}>{d.label}</tspan> <tspan opacity="0.6" style={{ fontVariantNumeric: "tabular-nums" }}>{format(d.from)}</tspan></text>
              <text x={x1 + 14} y={yr[i] + 4} fontSize="12" fill={INK} fontWeight={hot === i ? 700 : 500} style={{ fontVariantNumeric: "tabular-nums" }}>{format(d.to)}</text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
