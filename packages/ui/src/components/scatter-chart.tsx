import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, corner, FILL1, FILL2, FILL3, INVERSE, ON_INVERSE, SPRING } from "./tokens";

export interface ScatterPoint {
  label: string;
  x: number;
  y: number;
  /** Bubble weight. Omit for equal dots. */
  size?: number;
}

export interface ScatterChartProps {
  data: ScatterPoint[];
  xLabel?: string;
  yLabel?: string;
  /** Appended to axis ticks and tooltip values, e.g. "%" or "h". */
  xSuffix?: string;
  ySuffix?: string;
  height?: number;
  label?: string;
  className?: string;
}

/** Round the domain out to tidy tick values. */
function nice(lo: number, hi: number, n = 4) {
  const span = hi - lo || Math.abs(hi) || 1;
  const raw = span / n, mag = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 2.5, 5, 10].find((m) => m * mag >= raw) ?? 10) * mag;
  const a = Math.floor(lo / step) * step, b = Math.ceil(hi / step) * step;
  const ticks: number[] = [];
  for (let v = a; v <= b + step / 1e6; v += step) ticks.push(Math.round(v * 1e6) / 1e6);
  return { a, b, ticks };
}

/** Bubbles spring up from the floor on a tidy grid. Point at one and it swells, guides run to both axes, and a card reads out the values. */
export function ScatterChart({ data, xLabel = "x", yLabel = "y", xSuffix = "", ySuffix = "", height = 260, label = "Scatter chart", className }: ScatterChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const X = nice(Math.min(...data.map((d) => d.x)), Math.max(...data.map((d) => d.x)));
  const Y = nice(Math.min(...data.map((d) => d.y)), Math.max(...data.map((d) => d.y)));
  const ss = data.map((d) => d.size ?? 1), smax = Math.max(...ss), smin = Math.min(...ss);
  const px = (v: number) => ((v - X.a) / (X.b - X.a || 1)) * 100;
  const py = (v: number) => ((v - Y.a) / (Y.b - Y.a || 1)) * 100;
  const dia = (i: number) => (smax === smin ? 20 : 12 + ((ss[i] - smin) / (smax - smin)) * 26);
  const order = data.map((_, i) => i).sort((a, b) => ss[b] - ss[a]);
  const h = hover === null ? null : data[hover];

  return (
    <div ref={ref} className={className} role="img" aria-label={`${label}: ${data.map((d) => `${d.label}, ${xLabel} ${d.x}${xSuffix}, ${yLabel} ${d.y}${ySuffix}`).join("; ")}`} onPointerLeave={() => setHover(null)} style={{ position: "relative", width: "100%", height: height + 54, paddingLeft: 40, paddingTop: 20, boxSizing: "border-box" }}>
      <span style={{ position: "absolute", left: 0, top: 0, fontSize: 12, opacity: 0.5 }}>{yLabel}</span>
      <div style={{ position: "relative", height, marginTop: 4 }}>
        {Y.ticks.map((t) => (
          <div key={`y${t}`} aria-hidden style={{ position: "absolute", left: 0, right: 0, bottom: `${py(t)}%`, height: 1, background: t === Y.a ? FILL3 : FILL2 }}>
            <span style={{ position: "absolute", right: "100%", top: -8, paddingRight: 8, fontSize: 11, opacity: 0.5, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{t}{ySuffix}</span>
          </div>
        ))}
        {X.ticks.map((t) => (
          <div key={`x${t}`} aria-hidden style={{ position: "absolute", top: 0, bottom: 0, left: `${px(t)}%`, width: 1, background: t === X.a ? FILL3 : FILL1 }}>
            <span style={{ position: "absolute", top: "100%", left: 0, transform: "translateX(-50%)", paddingTop: 6, fontSize: 11, opacity: 0.5, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{t}{xSuffix}</span>
          </div>
        ))}

        <AnimatePresence>
          {h && (
            <>
              <motion.span key="gx" aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} style={{ position: "absolute", left: `${px(h.x)}%`, bottom: 0, width: 1, height: `${py(h.y)}%`, background: FILL3, pointerEvents: "none" }} />
              <motion.span key="gy" aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} style={{ position: "absolute", left: 0, bottom: `${py(h.y)}%`, height: 1, width: `${px(h.x)}%`, background: FILL3, pointerEvents: "none" }} />
            </>
          )}
        </AnimatePresence>

        {order.map((i) => {
          const d = data[i], s = dia(i), on = hover === i;
          return (
            <motion.button
              key={d.label} type="button" aria-label={`${d.label}: ${xLabel} ${d.x}${xSuffix}, ${yLabel} ${d.y}${ySuffix}`}
              onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
              initial={reduce ? false : { scale: 0, y: 24 }}
              animate={{ scale: inView ? (on ? 1.3 : 1) : 0, y: inView ? 0 : 24, opacity: hover === null ? 0.82 : on ? 1 : 0.22 }}
              transition={{ scale: on ? SPRING.pop : { ...SPRING.settle, delay: inView && hover === null ? 0.1 + i * 0.05 : 0 }, y: { ...SPRING.settle, delay: i * 0.05 }, opacity: { duration: 0.2 } }}
              style={{ position: "absolute", left: `${px(d.x)}%`, bottom: `${py(d.y)}%`, width: s, height: s, margin: `0 0 ${-s / 2}px ${-s / 2}px`, padding: 0, border: 0, borderRadius: 999, background: ACCENT, cursor: "pointer", zIndex: on ? 3 : 1 }}
            />
          );
        })}

        <AnimatePresence>
          {h && hover !== null && (
            <motion.div
              key="tip"
              initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{ default: SPRING.pop, opacity: { duration: 0.15 } }}
              style={{
                position: "absolute", zIndex: 4, pointerEvents: "none", padding: "7px 10px", borderRadius: corner(11), background: INVERSE, color: ON_INVERSE, fontSize: 12, whiteSpace: "nowrap", display: "grid", gap: 2,
                left: `${px(h.x)}%`, x: px(h.x) > 68 ? "calc(-100% - 6px)" : "6px",
                bottom: py(h.y) > 72 ? undefined : `calc(${py(h.y)}% + ${dia(hover) / 2 + 8}px)`,
                top: py(h.y) > 72 ? `calc(${100 - py(h.y)}% + ${dia(hover) / 2 + 8}px)` : undefined,
              }}
            >
              <b>{h.label}</b>
              <span style={{ opacity: 0.8, fontVariantNumeric: "tabular-nums" }}>{xLabel} {h.x}{xSuffix} · {yLabel} {h.y}{ySuffix}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div style={{ textAlign: "center", fontSize: 12, opacity: 0.5, marginTop: 26 }}>{xLabel}</div>
    </div>
  );
}
