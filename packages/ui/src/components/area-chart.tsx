import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef } from "react";
import { ACCENT, corner, FADE_BLUR, FILL3, INVERSE, ON_INVERSE, SPRING } from "./tokens";
import { fmtWith, smooth, useWidth } from "./size";

export interface ChartPoint {
  label: string;
  value: number;
}

export interface AreaChartProps {
  data: ChartPoint[];
  height?: number;
  /** Format the value shown in the tooltip. */
  format?: (value: number) => string;
  /** Serializable alternative to `format`. */
  prefix?: string;
  suffix?: string;
  /** Accessible description of the chart. */
  label?: string;
  className?: string;
}

const PX = 30, PY = 14;

/** Smooth area chart. Draws itself in; a guide and dot follow the pointer on springs and a tooltip rides above. Arrow keys work. */
export function AreaChart({ data, height = 200, format: fmt, prefix, suffix, label = "Area chart", className }: AreaChartProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const [box, w] = useWidth<HTMLDivElement>();
  const gid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const inView = useInView(box, { once: true });
  const [idx, setIdx] = useState(data.length - 1);
  const [active, setActive] = useState(false);

  const n = data.length;
  const vals = data.map((d) => d.value);
  const mn = Math.min(...vals), mx = Math.max(...vals), span = mx - mn || 1;
  const lo = mn - span * 0.25, hi = mx + span * 0.12;
  const pts = data.map((d, i) => [PX + (i * (w - 2 * PX)) / Math.max(1, n - 1), PY + (1 - (d.value - lo) / (hi - lo)) * (height - 2 * PY)] as [number, number]);
  const line = smooth(pts, PY, height - PY);
  const area = `${line}L${pts[n - 1][0]},${height}L${pts[0][0]},${height}Z`;

  const cx = useSpring(pts[idx][0], { stiffness: 700, damping: 45 });
  const cy = useSpring(pts[idx][1], { stiffness: 700, damping: 45 });
  const tipX = useMotionValue(pts[idx][0]);
  useEffect(() => {
    cx.set(pts[idx][0]);
    cy.set(pts[idx][1]);
    tipX.set(pts[idx][0]);
  }, [idx, w, height]); // eslint-disable-line react-hooks/exhaustive-deps
  const tx = useSpring(tipX, { stiffness: 380, damping: 30 });

  const at = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    setIdx(Math.min(n - 1, Math.max(0, Math.round(((e.clientX - r.left - PX) / (w - 2 * PX)) * (n - 1)))));
  };

  return (
    <div
      ref={box}
      className={className}
      role="img"
      aria-label={`${label}: ${data[0].label} ${format(data[0].value)} to ${data[n - 1].label} ${format(data[n - 1].value)}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") setIdx((i) => Math.min(n - 1, i + 1));
        if (e.key === "ArrowLeft") setIdx((i) => Math.max(0, i - 1));
        setActive(true);
      }}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      onPointerEnter={() => setActive(true)}
      onPointerMove={at}
      onPointerLeave={() => { setActive(false); setIdx(n - 1); }}
      style={{ position: "relative", width: "100%", height: height + 44, paddingTop: 44, touchAction: "pan-y", color: ACCENT, outline: "none" }}
    >
      <svg width={w} height={height} style={{ display: "block", overflow: "visible" }} aria-hidden>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.28" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path d={area} fill={`url(#${gid})`} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: inView ? 1 : 0 }} transition={{ duration: 0.8, delay: 0.3 }} />
        <motion.path
          d={line} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: inView ? 1 : 0 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.line x1={0} x2={0} y1={0} y2={height} stroke={FILL3} strokeWidth="1.5" style={{ x: cx, opacity: active ? 1 : 0, transition: "opacity .2s" }} />
        <motion.circle r={active ? 6 : 4.5} fill="currentColor" style={{ x: cx, y: cy, transition: "r .2s" }} />
      </svg>
      <motion.div style={{ position: "absolute", left: 0, top: 0, x: tx, pointerEvents: "none" }}>
        <motion.div
          initial={false}
          animate={{ opacity: active ? 1 : 0, y: active ? 0 : 6, scale: active ? 1 : 0.85 }}
          transition={{ default: SPRING.pop, opacity: { duration: 0.15 } }}
          style={{ transform: "translateX(-50%)", transformOrigin: "50% 100%", whiteSpace: "nowrap", padding: "6px 10px", borderRadius: corner(10), background: INVERSE, color: ON_INVERSE, fontSize: 13, fontWeight: 600 }}
        >
          <span style={{ opacity: 0.6, fontWeight: 500, marginRight: 8 }}>{data[idx].label}</span>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={data[idx].value} initial={{ opacity: 0, y: 6, filter: "blur(2px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -6, filter: "blur(2px)" }} transition={FADE_BLUR} style={{ display: "inline-block", fontVariantNumeric: "tabular-nums" }}>
              {format(data[idx].value)}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <span aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        {active ? `${data[idx].label}: ${format(data[idx].value)}` : ""}
      </span>
    </div>
  );
}
