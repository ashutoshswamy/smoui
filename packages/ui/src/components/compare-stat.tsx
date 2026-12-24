import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL2, NEGATIVE, POSITIVE, SPRING, tone } from "./tokens";
import { Counter } from "./counter";
import { fmtWith } from "./size";

export interface CompareStatProps {
  label: string;
  /** One value per period, this time. */
  current: number[];
  /** The same periods, last time. */
  previous: number[];
  periods: string[];
  prefix?: string;
  suffix?: string;
  currentLabel?: string;
  previousLabel?: string;
  className?: string;
}

/** This period against the last, side by side. Totals up top with the change, paired bars below; point at a pair and the caption names both numbers. */
export function CompareStat({ label, current, previous, periods, prefix = "", suffix = "", currentLabel = "This week", previousLabel = "Last week", className }: CompareStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);
  const fmt = fmtWith(undefined, prefix, suffix);
  const a = current.reduce((s, v) => s + v, 0), b = previous.reduce((s, v) => s + v, 0);
  const delta = b ? ((a - b) / b) * 100 : 0, up = delta >= 0, c = up ? POSITIVE : NEGATIVE;
  const max = Math.max(...current, ...previous, 1);
  const H = 92;
  return (
    <div ref={ref} className={className} onPointerLeave={() => setHot(null)} style={{ padding: 20, borderRadius: corner(28), background: FILL2, boxShadow: EDGE, minWidth: 280, maxWidth: 360 }}>
      <p style={{ margin: 0, fontSize: 13, opacity: 0.65 }}>{label}</p>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 2 }}>
        <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.03em" }}><Counter to={a} prefix={prefix} suffix={suffix} tabular={false} /></span>
        <span style={{ fontSize: 13, fontWeight: 600, color: c, background: `color-mix(in srgb, ${c} 14%, transparent)`, padding: "2px 8px", borderRadius: corner(999) }}>{up ? "+" : "−"}{Math.abs(delta).toFixed(1)}%</span>
      </div>
      <div role="img" aria-label={`${label}: ${fmt(a)} ${currentLabel.toLowerCase()} against ${fmt(b)} ${previousLabel.toLowerCase()}`} style={{ display: "flex", alignItems: "flex-end", gap: 8, height: H, marginTop: 18 }}>
        {periods.map((p, i) => (
          <div key={p} onPointerEnter={() => setHot(i)} style={{ flex: 1, height: "100%", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 3, opacity: hot === null || hot === i ? 1 : 0.4, transition: "opacity .15s" }}>
            {[[previous[i], tone(26)], [current[i], ACCENT]].map(([v, col], k) => (
              <motion.span key={k} initial={reduce ? false : { height: 0 }} animate={{ height: inView ? Math.max(3, ((v as number) / max) * H) : 0 }} transition={{ ...SPRING.settle, delay: reduce ? 0 : i * 0.05 + k * 0.04 }} style={{ flex: 1, maxWidth: 14, borderRadius: `${corner(6)} ${corner(6)} 2px 2px`, background: col as string }} />
            ))}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>{periods.map((p, i) => <span key={p} style={{ flex: 1, textAlign: "center", fontSize: 11, opacity: hot === i ? 1 : 0.55, transition: "opacity .15s" }}>{p}</span>)}</div>
      <div style={{ position: "relative", height: 20, marginTop: 12, fontSize: 12 }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={hot ?? "legend"} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={FADE_BLUR} style={{ display: "flex", gap: 14, alignItems: "center" }}>
            {hot === null ? (
              <><span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><i style={{ width: 8, height: 8, borderRadius: 99, background: ACCENT }} />{currentLabel}</span><span style={{ display: "inline-flex", alignItems: "center", gap: 6, opacity: 0.7 }}><i style={{ width: 8, height: 8, borderRadius: 99, background: tone(26) }} />{previousLabel}</span></>
            ) : (
              <span style={{ fontVariantNumeric: "tabular-nums" }}><b>{periods[hot]}</b> &nbsp;{fmt(current[hot])} vs {fmt(previous[hot])}</span>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
