import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Counter } from "./counter";
import { Sparkline } from "./sparkline";
import { ACCENT, corner, EDGE, FILL1, NEGATIVE, POSITIVE, SPRING } from "./tokens";
import { Paths } from "./icon";

export interface StatCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  /** Percent change. Sign sets the arrow and color. */
  delta?: number;
  /** Trend line under the value. */
  data?: number[];
  className?: string;
}

/** Metric tile. The value counts to its number, the delta arrow turns with its sign, the trend line draws itself. */
export function StatCard({ label, value, prefix, suffix, decimals, delta, data, className }: StatCardProps) {
  const reduce = useReducedMotion();
  const previous = useRef(value);
  const [flash, setFlash] = useState(0);
  useEffect(() => {
    if (previous.current !== value) {
      previous.current = value;
      setFlash((n) => n + 1);
    }
  }, [value]);
  const up = (delta ?? 0) >= 0;
  const c = up ? POSITIVE : NEGATIVE;
  return (
    <motion.div
      className={className}
      whileHover={reduce ? undefined : { scale: 1.02 }}
      transition={SPRING.settle}
      style={{ display: "flex", flexDirection: "column", gap: 10, padding: 20, borderRadius: corner(24), background: FILL1, boxShadow: EDGE, minWidth: 180, position: "relative", overflow: "hidden" }}
    >
      <AnimatePresence>{!reduce && flash > 0 && <motion.span key={flash} aria-hidden initial={{ opacity: 0 }} animate={{ opacity: [0, 0.18, 0] }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} style={{ position: "absolute", inset: 0, background: ACCENT, pointerEvents: "none", borderRadius: "inherit" }} />}</AnimatePresence>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <span style={{ fontSize: 13, opacity: 0.65 }}>{label}</span>
        {delta !== undefined && (
          <span
            aria-label={`${up ? "Up" : "Down"} ${Math.abs(delta)} percent`}
            style={{ display: "inline-flex", alignItems: "center", gap: 3, height: 22, padding: "0 8px 0 6px", borderRadius: corner(999), fontSize: 12, fontWeight: 600, color: c, background: `color-mix(in srgb, ${c} 14%, transparent)` }}
          >
            <motion.svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" animate={{ rotate: up ? 0 : 180 }} transition={SPRING.pop}>
              <Paths name="arrowUp" />
            </motion.svg>
            {Math.abs(delta)}%
          </span>
        )}
      </div>
      <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
        <Counter to={value} prefix={prefix} suffix={suffix} decimals={decimals} tabular={false} />
      </span>
      {data && <Sparkline data={data} width={140} height={34} label={label} />}
    </motion.div>
  );
}
