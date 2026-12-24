import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { corner, INK, INVERSE, ON_ACCENT, ON_INVERSE, SPRING, tone } from "./tokens";
import type { ChartPoint } from "./area-chart";
import { fmtWith } from "./size";

export interface TreemapProps {
  data: ChartPoint[];
  height?: number;
  format?: (value: number) => string;
  prefix?: string;
  suffix?: string;
  label?: string;
  className?: string;
}

type Rect = { i: number; x: number; y: number; w: number; h: number };

/** Squarified layout: fill the shorter side with a row, keep adding items while the worst aspect ratio improves. */
function squarify(items: { i: number; a: number }[], W: number, H: number): Rect[] {
  const out: Rect[] = [];
  let x = 0, y = 0, w = W, h = H, row: typeof items = [];
  const worst = (r: typeof items, side: number) => {
    const s = r.reduce((t, d) => t + d.a, 0), mx = Math.max(...r.map((d) => d.a)), mn = Math.min(...r.map((d) => d.a));
    return Math.max((side * side * mx) / (s * s), (s * s) / (side * side * mn));
  };
  const flush = () => {
    const s = row.reduce((t, d) => t + d.a, 0);
    if (w >= h) { const rw = s / h; let cy = y; row.forEach((d) => { const rh = d.a / rw; out.push({ i: d.i, x, y: cy, w: rw, h: rh }); cy += rh; }); x += rw; w -= rw; }
    else { const rh = s / w; let cx = x; row.forEach((d) => { const rw = d.a / rh; out.push({ i: d.i, x: cx, y, w: rw, h: rh }); cx += rw; }); y += rh; h -= rh; }
    row = [];
  };
  items.forEach((it) => {
    const side = Math.min(w, h);
    if (row.length && worst([...row, it], side) > worst(row, side)) flush();
    row.push(it);
  });
  if (row.length) flush();
  return out;
}

/** Area equals value. Tiles unfold from the largest down; point at one and it lifts, the rest step back, and a card gives its share. */
export function Treemap({ data, height = 260, format: fmt, prefix, suffix, label = "Treemap", className }: TreemapProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const [W, setW] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    setW(el.clientWidth); ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const total = data.reduce((a, d) => a + d.value, 0);
  const sorted = data.map((d, i) => ({ i, a: (d.value / total) * W * height })).sort((a, b) => b.a - a.a);
  const rects = W ? squarify(sorted, W, height) : [];
  const rank = (i: number) => sorted.findIndex((s) => s.i === i);
  const hr = rects.find((r) => r.i === hover);
  const gap = 3;

  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${data.map((d) => `${d.label} ${format(d.value)}`).join(", ")}`} onPointerLeave={() => setHover(null)} style={{ position: "relative", width: "100%", height }}>
      {rects.map((r) => {
        const d = data[r.i], r0 = rank(r.i), on = hover === r.i;
        const full = r.w >= 84 && r.h >= 52, mini = !full && r.w >= 44 && r.h >= 26;
        const light = r0 < 1;
        return (
          <motion.div
            key={r.i} tabIndex={0} aria-label={`${d.label} ${format(d.value)}`}
            onPointerEnter={() => setHover(r.i)} onFocus={() => setHover(r.i)} onBlur={() => setHover(null)}
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: inView ? (hover === null || on ? 1 : 0.38) : 0, scale: inView ? (on ? 1.025 : 1) : 0.8 }}
            transition={{ scale: on ? SPRING.pop : { ...SPRING.settle, delay: hover === null ? r0 * 0.07 : 0 }, opacity: { duration: 0.25, delay: hover === null ? r0 * 0.07 : 0 } }}
            style={{ position: "absolute", left: r.x + gap / 2, top: r.y + gap / 2, width: r.w - gap, height: r.h - gap, borderRadius: Math.min(14, (r.h - gap) / 3), background: tone(Math.max(16, 100 - r0 * 15)), color: light ? ON_ACCENT : INK, padding: full ? 10 : 6, boxSizing: "border-box", overflow: "hidden", outline: "none", display: "flex", flexDirection: "column", justifyContent: "space-between", zIndex: on ? 2 : 1, transformOrigin: "50% 50%" }}
          >
            {(full || mini) && <span style={{ fontSize: full ? 13 : 11, fontWeight: 600, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.label}</span>}
            {full && <span style={{ fontSize: 12, opacity: 0.8, fontVariantNumeric: "tabular-nums" }}>{format(d.value)} · {Math.round((d.value / total) * 100)}%</span>}
          </motion.div>
        );
      })}
      <AnimatePresence>
        {hr && hover !== null && !(hr.w >= 84 && hr.h >= 52) && (
          <motion.div
            key="tip"
            initial={{ opacity: 0, y: 6, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ default: SPRING.pop, opacity: { duration: 0.15 } }}
            style={{ position: "absolute", zIndex: 5, pointerEvents: "none", left: Math.min(Math.max(hr.x + hr.w / 2, 70), W - 70), top: hr.y + 8, x: "-50%", padding: "6px 10px", borderRadius: corner(10), background: INVERSE, color: ON_INVERSE, fontSize: 12, whiteSpace: "nowrap", display: "grid", gap: 1, textAlign: "center" }}
          >
            <b>{data[hover].label}</b>
            <span style={{ opacity: 0.8, fontVariantNumeric: "tabular-nums" }}>{format(data[hover].value)} · {Math.round((data[hover].value / total) * 100)}%</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
