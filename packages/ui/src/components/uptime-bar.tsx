import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { corner, INVERSE, NEGATIVE, ON_INVERSE, POSITIVE, SPRING, WARNING } from "./tokens";

export interface UptimeDay {
  /** Shown in the card, e.g. "Mar 4". */
  label: string;
  /** Uptime that day, 0 to 100. */
  value: number;
}

export interface UptimeBarProps {
  data: UptimeDay[];
  /** Name of the service. */
  name?: string;
  height?: number;
  className?: string;
}

const colorOf = (v: number) => (v >= 99.9 ? POSITIVE : v >= 98 ? WARNING : NEGATIVE);
const wordOf = (v: number) => (v >= 99.9 ? "Operational" : v >= 98 ? "Degraded" : "Outage");

/** A status history strip, one bar per day. The bars rise left to right, pointing at one lifts it and the others step back, and a card names the day and how it went. */
export function UptimeBar({ data, name = "Service", height = 40, className }: UptimeBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const avg = data.reduce((a, d) => a + d.value, 0) / data.length;
  const h = hover === null ? null : data[hover];

  return (
    <div ref={ref} className={className} onPointerLeave={() => setHover(null)} style={{ width: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>{name}</span>
        <span style={{ fontSize: 13, fontVariantNumeric: "tabular-nums", color: colorOf(avg) }}>{avg.toFixed(2)}% uptime</span>
      </div>
      <div role="img" aria-label={`${name}: ${avg.toFixed(2)}% uptime over ${data.length} days`} style={{ position: "relative", display: "flex", gap: 3, height }}>
        {data.map((d, i) => (
          <motion.span
            key={i} tabIndex={0} aria-label={`${d.label}: ${d.value}%, ${wordOf(d.value)}`}
            onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
            initial={reduce ? false : { scaleY: 0, opacity: 0 }}
            animate={{ scaleY: inView ? (hover === i ? 1.12 : 1) : 0, opacity: inView ? (hover === null || hover === i ? 1 : 0.4) : 0 }}
            transition={{ scaleY: hover === i ? SPRING.pop : { ...SPRING.settle, delay: i * 0.012 }, opacity: { duration: 0.2, delay: hover === null ? i * 0.012 : 0 } }}
            style={{ flex: 1, minWidth: 0, borderRadius: 4, background: colorOf(d.value), transformOrigin: "50% 100%", outline: "none" }}
          />
        ))}
        <AnimatePresence>
          {h && hover !== null && (
            <div style={{ position: "absolute", left: `${((hover + 0.5) / data.length) * 100}%`, bottom: "100%", width: 0, height: 0, zIndex: 3, pointerEvents: "none" }}>
              <div style={{ position: "absolute", left: -80, bottom: 10, width: 160, display: "flex", justifyContent: "center" }}>
                <motion.div key={hover} initial={{ opacity: 0, y: 6, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ default: SPRING.pop, opacity: { duration: 0.15 } }}
                  style={{ padding: "6px 10px", borderRadius: corner(10), background: INVERSE, color: ON_INVERSE, fontSize: 12, textAlign: "center", whiteSpace: "nowrap", display: "grid", gap: 1 }}>
                  <b>{h.label}</b>
                  <span style={{ opacity: 0.85, fontVariantNumeric: "tabular-nums" }}>{wordOf(h.value)} · {h.value}%</span>
                </motion.div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, opacity: 0.5, marginTop: 8 }}><span>{data[0]?.label}</span><span>{data[data.length - 1]?.label}</span></div>
    </div>
  );
}
