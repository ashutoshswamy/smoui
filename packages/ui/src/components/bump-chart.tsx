import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { INK, ON_ACCENT, SPRING, tone } from "./tokens";
import { useWidth } from "./size";

export interface BumpSeries {
  name: string;
  /** Rank at each step, 1 = top. */
  ranks: number[];
}

export interface BumpChartProps {
  series: BumpSeries[];
  /** One label per step. */
  labels: string[];
  height?: number;
  className?: string;
}

const RIGHT = 84, LEFT = 18;
const shade = (i: number, n: number) => tone(Math.round(100 - (i / Math.max(1, n - 1)) * 62));

/** Who was ahead of whom, step by step. Lines swap places the way rankings do; point at one and it comes forward while the rest fade. */
export function BumpChart({ series, labels, height = 280, className }: BumpChartProps) {
  const [ref, W] = useWidth<HTMLDivElement>(460);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);
  const n = labels.length, top = 18, bot = 30, ranksN = Math.max(...series.flatMap((s) => s.ranks));
  const x = (i: number) => LEFT + (i * (W - LEFT - RIGHT)) / Math.max(1, n - 1);
  const y = (r: number) => top + ((r - 1) * (height - top - bot)) / Math.max(1, ranksN - 1);
  const path = (r: number[]) => r.map((v, i) => (i ? `C${(x(i - 1) + x(i)) / 2},${y(r[i - 1])} ${(x(i - 1) + x(i)) / 2},${y(v)} ${x(i)},${y(v)}` : `M${x(0)},${y(v)}`)).join("");
  const order = series.map((_, i) => i).sort((a, b) => (hot === a ? 1 : hot === b ? -1 : 0));
  return (
    <div ref={ref} className={className} onPointerLeave={() => setHot(null)} style={{ width: "100%" }}>
      <svg width={W} height={height} viewBox={`0 0 ${W} ${height}`} role="img" aria-label={`Ranking over ${labels.join(", ")}: ${series.map((s) => `${s.name} ${s.ranks.join(" then ")}`).join("; ")}`} style={{ display: "block", overflow: "visible" }}>
        {labels.map((l, i) => <text key={l} x={x(i)} y={height - 6} textAnchor="middle" fontSize="11" fill={INK} opacity="0.55">{l}</text>)}
        {order.map((si) => {
          const s = series[si], on = hot === null || hot === si, col = shade(si, series.length), strong = hot === si ? tone(100) : col;
          return (
            <motion.g key={s.name} onPointerEnter={() => setHot(si)} initial={false} animate={{ opacity: on ? 1 : 0.18 }} transition={{ duration: 0.18 }} style={{ color: strong, cursor: "default" }}>
              <motion.path d={path(s.ranks)} fill="none" stroke="currentColor" strokeWidth={hot === si ? 6 : 4} strokeLinecap="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: inView ? 1 : 0 }} transition={{ duration: 0.9, delay: si * 0.07, ease: [0.22, 1, 0.36, 1] }} />
              {s.ranks.map((r, i) => (
                <motion.g key={i} initial={reduce ? false : { scale: 0 }} animate={{ scale: inView ? 1 : 0 }} transition={{ ...SPRING.pop, delay: 0.2 + i * 0.08 + si * 0.04 }} style={{ transformOrigin: `${x(i)}px ${y(r)}px` }}>
                  <circle cx={x(i)} cy={y(r)} r={9.5} fill="currentColor" />
                  <text x={x(i)} y={y(r) + 3.6} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={ON_ACCENT}>{r}</text>
                </motion.g>
              ))}
              <text x={x(n - 1) + 18} y={y(s.ranks[n - 1]) + 4} fontSize="12" fontWeight={hot === si ? 700 : 500} fill={INK}>{s.name}</text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
