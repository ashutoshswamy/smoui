import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { corner, FADE_BLUR, FILL2, INVERSE, ON_INVERSE, SPRING, tone } from "./tokens";

export interface HeatmapProps {
  /** Values in column order: rows cells per column. */
  data: number[];
  /** Cells per column (7 for weekdays). */
  rows?: number;
  cell?: number;
  gap?: number;
  /** Tooltip text for a cell. */
  describe?: (value: number, index: number) => string;
  label?: string;
  className?: string;
}

const LEVELS = [0, 28, 48, 72, 100];

/** Grid of intensity cells, like a contribution graph. Cells pop in as a diagonal wave and a tooltip follows the pointer on a spring. */
export function Heatmap({ data, rows = 7, cell = 14, gap = 4, describe = (v) => `${v}`, label = "Heatmap", className }: HeatmapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);
  const cols = Math.ceil(data.length / rows);
  const max = Math.max(...data, 1);
  const level = (v: number) => (v <= 0 ? 0 : Math.min(4, 1 + Math.floor((v / max) * 3.999)));
  const step = cell + gap;
  const pos = (i: number) => ({ x: Math.floor(i / rows) * step + cell / 2, y: (i % rows) * step });

  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${data.length} cells, peak ${max}`} onPointerLeave={() => setHot(null)} style={{ position: "relative", width: cols * step - gap, height: rows * step - gap, marginTop: 36 }}>
      {data.map((v, i) => {
        const c = Math.floor(i / rows), r = i % rows, lv = level(v);
        return (
          <motion.span
            key={i}
            tabIndex={-1}
            onPointerEnter={() => setHot(i)}
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: hot === i ? 1.25 : inView ? 1 : 0, opacity: inView ? 1 : 0 }}
            transition={{ scale: hot === i ? SPRING.pop : { ...SPRING.settle, delay: (c + r) * 0.02 }, opacity: { duration: 0.2, delay: (c + r) * 0.02 } }}
            style={{ position: "absolute", left: c * step, top: r * step, width: cell, height: cell, borderRadius: Math.max(3, cell * 0.32), background: lv === 0 ? FILL2 : tone(LEVELS[lv]) }}
          />
        );
      })}
      <AnimatePresence>
        {hot !== null && (
          <motion.div
            key="tip"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1, x: pos(hot).x, y: pos(hot).y - 36 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.1 } }}
            transition={{ x: { type: "spring", stiffness: 500, damping: 36 }, y: { type: "spring", stiffness: 500, damping: 36 }, default: SPRING.fade }}
            style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", zIndex: 2 }}
          >
            <div style={{ transform: "translateX(-50%)", padding: "5px 9px", borderRadius: corner(8), background: INVERSE, color: ON_INVERSE, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>{describe(data[hot], hot)}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
