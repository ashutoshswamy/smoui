import { useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { ACCENT, corner, FADE_BLUR, fill, FILL2, FILL3, INVERSE, ON_INVERSE, SPRING, tone } from "./tokens";
import { fmtWith, smooth, useWidth } from "./size";

export interface LineSeries {
  name: string;
  data: number[];
}

export interface LineChartProps {
  series: LineSeries[];
  /** One label per point. */
  labels: string[];
  height?: number;
  format?: (v: number) => string;
  prefix?: string;
  suffix?: string;
  label?: string;
  className?: string;
}

const PX = 28, PY = 16;
const COLORS = [ACCENT, fill(60), tone(45)];

/** Multi-series line chart. Lines draw in, a guide scrubs across with a tooltip listing every series, and the legend chips toggle lines on a spring. */
export function LineChart({ series, labels, height = 200, format: fmt, prefix, suffix, label = "Line chart", className }: LineChartProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const [box, w] = useWidth<HTMLDivElement>();
  const inView = useInView(box, { once: true });
  const reduce = useReducedMotion();
  const [off, setOff] = useState<number[]>([]);
  const [idx, setIdx] = useState<number | null>(null);
  const n = labels.length;
  const vis = series.map((s, i) => ({ s, i })).filter(({ i }) => !off.includes(i));
  const all = (vis.length ? vis : series.map((s, i) => ({ s, i }))).flatMap(({ s }) => s.data);
  const mn = Math.min(...all), mx = Math.max(...all), span = mx - mn || 1;
  const lo = mn - span * 0.15, hi = mx + span * 0.12;
  const X = (i: number) => PX + (i * (w - 2 * PX)) / Math.max(1, n - 1);
  const Y = (v: number) => PY + (1 - (v - lo) / (hi - lo)) * (height - 2 * PY);
  const at = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    setIdx(Math.min(n - 1, Math.max(0, Math.round(((e.clientX - r.left - PX) / (w - 2 * PX)) * (n - 1)))));
  };

  return (
    <div ref={box} className={className} role="img" aria-label={`${label}: ${series.map((s) => s.name).join(", ")}`} style={{ width: "100%" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
        {series.map((s, i) => {
          const hidden = off.includes(i);
          return (
            <motion.button key={s.name} type="button" aria-pressed={!hidden} whileTap={{ scale: 0.94 }} transition={SPRING.pop} onClick={() => setOff((o) => (hidden ? o.filter((x) => x !== i) : [...o, i]))}
              style={{ display: "inline-flex", alignItems: "center", gap: 7, height: 30, padding: "0 12px 0 10px", border: 0, borderRadius: corner(999), background: hidden ? "transparent" : FILL2, color: "inherit", font: "inherit", fontSize: 13, cursor: "pointer", opacity: hidden ? 0.5 : 1, transition: "opacity .2s, background .2s" }}>
              <span aria-hidden style={{ width: 8, height: 8, borderRadius: 999, background: COLORS[i % COLORS.length] }} />{s.name}
            </motion.button>
          );
        })}
      </div>
      <div style={{ position: "relative", height: height + 36, paddingTop: 36 }} onPointerMove={at} onPointerLeave={() => setIdx(null)}>
        <svg width={w} height={height} style={{ display: "block", overflow: "visible" }} aria-hidden>
          {[0, 1, 2, 3].map((k) => <line key={k} x1={0} x2={w} y1={PY + (k * (height - 2 * PY)) / 3} y2={PY + (k * (height - 2 * PY)) / 3} stroke={FILL2} strokeWidth="1" />)}
          {idx !== null && <motion.line x1={X(idx)} x2={X(idx)} y1={0} y2={height} stroke={FILL3} strokeWidth="1.5" initial={false} animate={{ x1: X(idx), x2: X(idx) }} transition={{ type: "spring", stiffness: 700, damping: 45 }} />}
          {series.map((s, si) => {
            const hidden = off.includes(si);
            const pts = s.data.map((v, i) => [X(i), Y(v)] as [number, number]);
            return (
              <g key={s.name} style={{ color: COLORS[si % COLORS.length] }}>
                <motion.path d={smooth(pts, PY, height - PY)} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: inView && !hidden ? 1 : 0, opacity: hidden ? 0 : 1 }} transition={{ pathLength: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: si * 0.12 }, opacity: { duration: 0.2 } }} />
                {idx !== null && !hidden && <motion.circle r="5" fill="currentColor" initial={false} animate={{ cx: pts[idx][0], cy: pts[idx][1] }} transition={{ type: "spring", stiffness: 700, damping: 45 }} />}
              </g>
            );
          })}
        </svg>
        <AnimatePresence>
          {idx !== null && (
            <motion.div key="tip" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1, x: X(idx) }} exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.1 } }}
              transition={{ x: { type: "spring", stiffness: 500, damping: 38 }, default: SPRING.fade }} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", zIndex: 2 }}>
              <div style={{ transform: "translateX(-50%)", padding: "6px 10px", borderRadius: corner(10), background: INVERSE, color: ON_INVERSE, fontSize: 12, whiteSpace: "nowrap", display: "grid", gap: 2 }}>
                <span style={{ opacity: 0.6 }}>{labels[idx]}</span>
                {vis.map(({ s, i }) => <span key={s.name} style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{s.name} {format(s.data[idx])}</span>)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div style={{ position: "relative", height: 0 }}>
          {labels.map((l, i) => (i % Math.ceil(n / Math.max(2, Math.floor(w / 56))) === 0 ? <span key={l} style={{ position: "absolute", left: X(i), top: 8, transform: "translateX(-50%)", fontSize: 11, opacity: idx === i ? 0.9 : 0.5, whiteSpace: "nowrap" }}>{l}</span> : null))}
        </div>
      </div>
    </div>
  );
}
