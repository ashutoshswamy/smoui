import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, corner, INK, INVERSE, ON_INVERSE, SPRING, tone } from "./tokens";
import { useWidth } from "./size";

export interface HistogramChartProps {
  /** Raw values. They are sorted into bins for you. */
  values: number[];
  bins?: number;
  height?: number;
  format?: (value: number) => string;
  prefix?: string;
  suffix?: string;
  /** Mark the average with a line. Default true. */
  showMean?: boolean;
  /** What each count is, for the tooltip. Default "values". */
  unit?: string;
  className?: string;
}

/** How a pile of numbers is spread out. Bars grow from the baseline; point at one for its range and count, and a line marks where the average falls. */
export function HistogramChart({ values, bins = 12, height = 220, format: f, prefix, suffix, showMean = true, unit = "values", className }: HistogramChartProps) {
  const [ref, W] = useWidth<HTMLDivElement>(460);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);
  const format = f ?? ((v: number) => (prefix ?? "") + (Math.round(v * 10) / 10).toLocaleString() + (suffix ?? ""));
  const { lo, hi, counts, mean, top } = useMemo(() => {
    const lo = Math.min(...values), hi = Math.max(...values), step = (hi - lo) / bins || 1;
    const counts = Array(bins).fill(0) as number[];
    values.forEach((v) => { counts[Math.min(bins - 1, Math.floor((v - lo) / step))]++; });
    const mx = Math.max(...counts), mag = 10 ** Math.floor(Math.log10(mx)), top = Math.ceil(mx / (mag / 2)) * (mag / 2);
    return { lo, hi, counts, mean: values.reduce((s, v) => s + v, 0) / values.length, top: top || 1 };
  }, [values, bins]);
  const L = 30, R = 8, T = 22, B = 24, pw = W - L - R, ph = height - T - B, bw = pw / bins, step = (hi - lo) / bins;
  const mx = L + ((mean - lo) / (hi - lo || 1)) * pw;
  const ticks = [0, 0.5, 1].map((p) => Math.round(top * p));
  return (
    <div ref={ref} className={className} onPointerLeave={() => setHot(null)} style={{ width: "100%", position: "relative" }}>
      <svg width={W} height={height} viewBox={`0 0 ${W} ${height}`} role="img" aria-label={`Distribution of ${values.length} ${unit} from ${format(lo)} to ${format(hi)}, average ${format(mean)}`} style={{ display: "block", overflow: "visible" }}>
        {ticks.map((t) => <g key={t}><rect x={L} y={T + ph - (t / top) * ph - 0.5} width={pw} height={1} fill={INK} opacity={t === 0 ? 0.25 : 0.08} /><text x={L - 8} y={T + ph - (t / top) * ph + 4} textAnchor="end" fontSize="10.5" fill={INK} opacity="0.55">{t}</text></g>)}
        {counts.map((c, i) => {
          const h = (c / top) * ph;
          return (
            <g key={i} onPointerEnter={() => setHot(i)}>
              <rect x={L + i * bw} y={T} width={bw} height={ph} fill="transparent" />
              <motion.rect x={L + i * bw + 1.5} width={Math.max(1, bw - 3)} rx={Math.min(6, bw / 3)} fill={ACCENT} initial={reduce ? false : { y: T + ph, height: 0 }} animate={{ y: inView ? T + ph - h : T + ph, height: inView ? h : 0, opacity: hot === null || hot === i ? 1 : 0.35 }} transition={{ y: { ...SPRING.settle, delay: reduce ? 0 : i * 0.03 }, height: { ...SPRING.settle, delay: reduce ? 0 : i * 0.03 }, opacity: { duration: 0.15 } }} />
            </g>
          );
        })}
        {[0, 0.25, 0.5, 0.75, 1].map((p) => <text key={p} x={L + p * pw} y={height - 4} textAnchor={p === 0 ? "start" : p === 1 ? "end" : "middle"} fontSize="10.5" fill={INK} opacity="0.55">{format(lo + p * (hi - lo))}</text>)}
        {showMean && (
          <motion.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: inView ? 1 : 0 }} transition={{ delay: 0.7 }}>
            <rect x={mx - 0.75} y={T - 4} width={1.5} height={ph + 4} fill={INK} opacity="0.7" />
            <text x={Math.min(Math.max(mx, L + 28), W - 34)} y={T - 9} textAnchor="middle" fontSize="11" fontWeight="600" fill={INK}>Mean {format(mean)}</text>
          </motion.g>
        )}
      </svg>
      <AnimatePresence>
        {hot !== null && (
          <div key="tip" style={{ position: "absolute", left: Math.min(Math.max(L + hot * bw + bw / 2, 60), W - 60), top: T + ph - (counts[hot] / top) * ph - 8, transform: "translate(-50%, -100%)", pointerEvents: "none", zIndex: 5 }}>
            <motion.div initial={{ opacity: 0, y: 4, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={SPRING.pop} style={{ background: INVERSE, color: ON_INVERSE, borderRadius: corner(10), padding: "6px 10px", fontSize: 12, whiteSpace: "nowrap", display: "grid", gap: 1, textAlign: "center" }}>
              <b>{counts[hot]} {unit}</b>
              <span style={{ opacity: 0.75, fontVariantNumeric: "tabular-nums" }}>{format(lo + hot * step)} to {format(lo + (hot + 1) * step)}</span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
