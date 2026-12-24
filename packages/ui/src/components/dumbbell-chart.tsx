import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, corner, FADE_BLUR, fill, FILL1, INVERSE, NEGATIVE, ON_INVERSE, POSITIVE, SPRING, tone } from "./tokens";
import { fmtWith } from "./size";

export interface DumbbellRow {
  label: string;
  from: number;
  to: number;
}

export interface DumbbellChartProps {
  data: DumbbellRow[];
  /** Names for the two dots, shown in the legend. */
  fromLabel?: string;
  toLabel?: string;
  format?: (value: number) => string;
  prefix?: string;
  suffix?: string;
  label?: string;
  className?: string;
}

const PAD = 4; // % of the width kept clear at each end
const R_FROM = 9, R_TO = 12;

/** Before and after per row, on one shared scale. Every row starts with both dots together at the "before" value; the "after" dot then travels out, pulling the bar behind it, and the change lands as a green or red tag. Point at a row (or focus it) to read both values. */
export function DumbbellChart({ data, fromLabel = "Before", toLabel = "After", format: fmt, prefix, suffix, label = "Dumbbell chart", className }: DumbbellChartProps) {
  const format = fmtWith(fmt, prefix, suffix);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const m = () => setW(el.clientWidth);
    m();
    const ro = new ResizeObserver(m);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const all = data.flatMap((d) => [d.from, d.to]);
  const lo = Math.min(...all), hi = Math.max(...all);
  const at = (v: number) => PAD + ((v - lo) / (hi - lo || 1)) * (100 - 2 * PAD);
  const px = (v: number) => (at(v) / 100) * w;
  const ticks = [0, 1, 2, 3].map((i) => lo + ((hi - lo) * i) / 3);
  const go = inView || !!reduce;

  return (
    <div className={className} role="img" aria-label={`${label}: ${data.map((d) => `${d.label} ${format(d.from)} to ${format(d.to)}`).join(", ")}`} onPointerLeave={() => setHover(null)} style={{ width: "100%" }}>
      <div ref={ref} style={{ position: "relative" }}>
        {w > 0 && ticks.map((t) => <span key={t} aria-hidden style={{ position: "absolute", top: 0, bottom: 0, left: px(t), width: 1, background: fill(7) }} />)}
        <div style={{ position: "relative", display: "grid", gap: 4 }}>
          {data.map((d, i) => {
            const diff = d.to - d.from, up = diff > 0, flat = diff === 0;
            const dim = hover !== null && hover !== i;
            const a = px(d.from), b = px(d.to);
            const spring = { ...SPRING.soft, delay: 0.25 + i * 0.07 };
            return (
              <div key={d.label} tabIndex={0} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} style={{ padding: "10px 0 24px", outline: "none", opacity: dim ? 0.35 : 1, transition: "opacity .2s" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "0 4px" }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.label}</span>
                  <motion.span initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: go ? 1 : 0, y: 0 }} transition={{ ...SPRING.fade, delay: 0.5 + i * 0.07 }} style={{ flexShrink: 0, borderRadius: 999, padding: "2px 9px", fontSize: 12, fontWeight: 700, fontVariantNumeric: "tabular-nums", color: flat ? undefined : up ? POSITIVE : NEGATIVE, background: flat ? FILL1 : `color-mix(in srgb, ${up ? POSITIVE : NEGATIVE} 14%, transparent)` }}>
                    {up ? "+" : diff < 0 ? "−" : ""}{format(Math.abs(diff))}
                  </motion.span>
                </div>

                <div style={{ position: "relative", height: 28, marginTop: 6 }}>
                  <motion.span aria-hidden initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: go ? 1 : 0 }} transition={spring} style={{ position: "absolute", top: 9, height: 10, borderRadius: 999, background: tone(28), left: `${at(Math.min(d.from, d.to))}%`, width: `${Math.abs(at(d.to) - at(d.from))}%`, transformOrigin: d.to >= d.from ? "0 50%" : "100% 50%" }} />
                  <motion.span aria-hidden initial={reduce ? false : { scale: 0 }} animate={{ scale: go ? (hover === i ? 1.15 : 1) : 0 }} transition={{ ...SPRING.pop, delay: go && hover === null ? i * 0.07 : 0 }} style={{ position: "absolute", top: 14 - R_FROM, left: 0, width: R_FROM * 2, height: R_FROM * 2, marginLeft: -R_FROM, x: a, borderRadius: 999, background: tone(55) }} />
                  <motion.span aria-hidden initial={reduce ? false : { x: a, scale: 0 }} animate={{ x: go ? b : a, scale: go ? (hover === i ? 1.15 : 1) : 0 }} transition={{ x: spring, scale: { ...SPRING.pop, delay: go && hover === null ? 0.1 + i * 0.07 : 0 } }} style={{ position: "absolute", top: 14 - R_TO, left: 0, width: R_TO * 2, height: R_TO * 2, marginLeft: -R_TO, borderRadius: 999, background: ACCENT }} />
                  <AnimatePresence>
                    {hover === i && [["from", d.from, a], ["to", d.to, b]].map(([k, v, x]) => (
                      <motion.span key={k as string} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={FADE_BLUR} style={{ position: "absolute", top: "100%", left: 0, x: Math.max(0, Math.min(w - 44, (x as number) - 22)), width: 44, textAlign: "center", marginTop: 2, borderRadius: corner(6), padding: "1px 0", fontSize: 11, fontWeight: 600, background: INVERSE, color: ON_INVERSE, pointerEvents: "none", zIndex: 2 }}>{format(v as number)}</motion.span>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {w > 0 && (
        <div aria-hidden style={{ position: "relative", height: 18, marginTop: 4, fontSize: 11, opacity: 0.55, fontVariantNumeric: "tabular-nums" }}>
          {ticks.map((t) => <span key={t} style={{ position: "absolute", left: px(t) - 20, width: 40, textAlign: "center" }}>{format(Math.round(t))}</span>)}
        </div>
      )}
      <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 10, fontSize: 12.5, opacity: 0.8 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}><i style={{ width: 10, height: 10, borderRadius: 99, background: tone(55) }} />{fromLabel}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}><i style={{ width: 12, height: 12, borderRadius: 99, background: ACCENT }} />{toLabel}</span>
      </div>
    </div>
  );
}
