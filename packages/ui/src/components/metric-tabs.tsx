import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, INK, INVERSE, NEGATIVE, ON_INVERSE, POSITIVE, SPRING, SURFACE } from "./tokens";
import { Counter } from "./counter";
import { smooth, useWidth } from "./size";
import { useCorner } from "./style-provider";

export interface Metric {
  id: string;
  label: string;
  value: number;
  /** Percent change. */
  delta?: number;
  /** Set when a falling number is good news, like churn or load time: a negative delta then reads green. */
  lowerIsBetter?: boolean;
  /** Trend in the same units as `value`, oldest first. */
  data: number[];
  /** One label per point, shown in the hover readout. */
  labels?: string[];
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export interface MetricTabsProps {
  metrics: Metric[];
  height?: number;
  className?: string;
}

const PX = 16;

/**
 * A row of headline numbers that is also a switch. Pick one and its trend takes over the chart, drawing itself in; slide across the chart
 * to read any point. Arrow keys move between tabs. A metric where lower is better shows its drops in green.
 */
export function MetricTabs({ metrics, height = 132, className }: MetricTabsProps) {
  const cornerOf = useCorner();
  const [id, setId] = useState(metrics[0]?.id);
  const [at, setAt] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [ref, W] = useWidth<HTMLDivElement>(420);
  const k = Math.max(0, metrics.findIndex((x) => x.id === id));
  const m = metrics[k];
  const n = m.data.length;
  const pad = 14, lo = Math.min(...m.data), hi = Math.max(...m.data), span = hi - lo || 1;
  const cw = Math.max(40, W - 12 - PX * 2);
  const X = (i: number) => PX + (i * cw) / Math.max(1, n - 1);
  const Y = (v: number) => pad + (1 - (v - lo) / span) * (height - pad * 2 - 8);
  const pts = m.data.map((v, i) => [X(i), Y(v)] as [number, number]);
  const line = smooth(pts, pad, height - pad), area = `${line}L${pts[n - 1][0]},${height}L${pts[0][0]},${height}Z`;
  const fmt = (v: number) => (m.prefix ?? "") + v.toLocaleString(undefined, { minimumFractionDigits: m.decimals ?? 0, maximumFractionDigits: m.decimals ?? 0 }) + (m.suffix ?? "");
  const shown = at ?? n - 1, pt = pts[shown];
  const pick = (i: number) => { const j = (i + metrics.length) % metrics.length; setId(metrics[j].id); setAt(null); tabs.current[j]?.focus(); tabs.current[j]?.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" }); };
  const scrub = (e: React.PointerEvent<SVGSVGElement>) => { const r = e.currentTarget.getBoundingClientRect(); setAt(Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left - PX) / cw) * (n - 1))))); };
  return (
    <div ref={ref} className={className} style={{ width: "100%", maxWidth: 520, borderRadius: corner(28), background: FILL2, boxShadow: EDGE, padding: 6, overflow: "hidden" }}>
      <div role="tablist" aria-label="Metric" style={{ display: "grid", gridAutoFlow: "column", gridAutoColumns: "minmax(112px, 1fr)", gap: 4, overflowX: "auto", scrollbarWidth: "none", overscrollBehaviorX: "contain" }}>
        {metrics.map((x, i) => {
          const on = x.id === m.id, good = ((x.delta ?? 0) >= 0) !== !!x.lowerIsBetter, c = good ? POSITIVE : NEGATIVE;
          return (
            <button
              key={x.id} ref={(e) => { tabs.current[i] = e; }} type="button" role="tab" id={`${uid}t${i}`} aria-selected={on} aria-controls={`${uid}p`} tabIndex={on ? 0 : -1}
              onClick={() => { setId(x.id); setAt(null); }}
              onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); pick(i + 1); } else if (e.key === "ArrowLeft") { e.preventDefault(); pick(i - 1); } else if (e.key === "Home") { e.preventDefault(); pick(0); } else if (e.key === "End") { e.preventDefault(); pick(metrics.length - 1); } }}
              style={{ position: "relative", border: 0, background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer", padding: "14px 14px 12px", borderRadius: corner(22) }}
            >
              {on && <motion.span layoutId={uid} transition={reduce ? { duration: 0 } : SPRING.lead} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(22), background: SURFACE }} />}
              <span style={{ position: "relative", display: "grid", gap: 2 }}>
                <span style={{ fontSize: 12, opacity: on ? 0.75 : 0.55, transition: "opacity .2s" }}>{x.label}</span>
                <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em" }}><Counter to={x.value} prefix={x.prefix} suffix={x.suffix} decimals={x.decimals} tabular={false} /></span>
                {x.delta !== undefined && <span style={{ fontSize: 12, fontWeight: 600, color: c }}>{x.delta >= 0 ? "+" : "−"}{Math.abs(x.delta)}%</span>}
              </span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`${uid}p`} aria-labelledby={`${uid}t${k}`} style={{ position: "relative", height, margin: "6px 0 4px" }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.svg
            key={m.id} width={W - 12} height={height} viewBox={`0 0 ${W - 12} ${height}`} role="img" aria-label={`${m.label} trend, ${fmt(m.data[0])} to ${fmt(m.data[n - 1])}`}
            onPointerMove={scrub} onPointerLeave={() => setAt(null)}
            initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(3px)" }} transition={FADE_BLUR}
            style={{ position: "absolute", inset: 0, overflow: "visible", color: ACCENT, touchAction: "pan-y" }}
          >
            <defs>
              <linearGradient id={`${uid}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: ACCENT, stopOpacity: 0.28 }} /><stop offset="1" style={{ stopColor: ACCENT, stopOpacity: 0 }} /></linearGradient>
            </defs>
            <motion.path d={area} fill={`url(#${uid}g)`} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }} />
            <motion.path d={line} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
            <motion.rect width={1.5} y={0} height={height} fill={INK} initial={false} animate={{ x: pt[0] - 0.75, opacity: at === null ? 0 : 0.18 }} transition={at === null ? { duration: 0.15 } : SPRING.follow} />
            <motion.circle r="5" fill="currentColor" initial={reduce ? { x: pts[n - 1][0], y: pts[n - 1][1] } : { x: pts[n - 1][0], y: pts[n - 1][1], scale: 0 }} animate={{ x: pt[0], y: pt[1], scale: 1 }} transition={{ x: SPRING.follow, y: SPRING.follow, scale: { ...SPRING.pop, delay: at === null ? 0.8 : 0 } }} style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          </motion.svg>
        </AnimatePresence>
        <AnimatePresence>
          {at !== null && (
            <div key="tip" style={{ position: "absolute", left: Math.min(Math.max(pt[0], 44), W - 12 - 44), top: Math.max(0, pt[1] - 14), transform: "translate(-50%, -100%)", pointerEvents: "none", zIndex: 4 }}>
              <motion.div initial={{ opacity: 0, y: 4, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={SPRING.pop} style={{ background: INVERSE, color: ON_INVERSE, borderRadius: corner(10), padding: "5px 10px", fontSize: 12, whiteSpace: "nowrap", display: "grid", textAlign: "center", fontVariantNumeric: "tabular-nums" }}>
                <b>{fmt(m.data[at])}</b>
                {m.labels?.[at] && <span style={{ opacity: 0.7 }}>{m.labels[at]}</span>}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
