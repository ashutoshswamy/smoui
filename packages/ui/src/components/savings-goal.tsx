import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, FILL3, ON_ACCENT, POSITIVE, SPRING } from "./tokens";
import { money, useSpringText } from "./finance";

export interface SavingsGoalProps {
  name: string;
  target: number;
  saved?: number;
  defaultSaved?: number;
  onChange?: (saved: number) => void;
  /** Quick-add amounts. Default 10, 50, 100. */
  steps?: number[];
  currency?: string;
  className?: string;
}

/** A goal with a ring that fills as you add to it. The saved amount rolls, the quick-add chips squash on press, and reaching the target turns the ring green and says so. */
export function SavingsGoal({ name, target, saved, defaultSaved = 0, onChange, steps = [10, 50, 100], currency = "USD", className }: SavingsGoalProps) {
  const [inner, setInner] = useState(defaultSaved);
  const value = Math.min(target, saved ?? inner);
  const reduce = useReducedMotion();
  const done = value >= target;
  const pct = target > 0 ? value / target : 0;
  const set = (v: number) => { const n = Math.max(0, Math.min(target, v)); setInner(n); onChange?.(n); };
  const text = useSpringText(value, (v) => money(v, currency, 0));
  const R = 52, C = 2 * Math.PI * R;
  const left = Math.max(0, target - value);

  return (
    <section aria-label={`${name} savings goal`} className={className} style={{ width: "100%", maxWidth: 340, borderRadius: corner(28), padding: 24, background: FILL2, boxShadow: EDGE }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div role="progressbar" aria-valuemin={0} aria-valuemax={target} aria-valuenow={value} aria-label={name} style={{ position: "relative", width: 124, height: 124, flexShrink: 0 }}>
          <svg viewBox="0 0 124 124" width="124" height="124" aria-hidden style={{ transform: "rotate(-90deg)" }}>
            <circle cx="62" cy="62" r={R} fill="none" stroke={FILL3} strokeWidth="12" />
            <motion.circle cx="62" cy="62" r={R} fill="none" stroke={done ? POSITIVE : ACCENT} strokeWidth="12" strokeLinecap="round" strokeDasharray={C} initial={false} animate={{ strokeDashoffset: C * (1 - pct) }} transition={reduce ? { duration: 0 } : SPRING.calm} style={{ transition: "stroke .3s" }} />
          </svg>
          <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 20, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{Math.round(pct * 100)}%</span>
        </div>
        <div style={{ minWidth: 0 }}>
          <p style={{ margin: 0, fontSize: 14, opacity: 0.65, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</p>
          <motion.p aria-live="polite" style={{ margin: "2px 0 0", fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>{text}</motion.p>
          <p style={{ margin: "2px 0 0", fontSize: 13, opacity: 0.65 }}>{done ? "Goal reached" : `${money(left, currency, 0)} to go of ${money(target, currency, 0)}`}</p>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
        {steps.map((s) => (
          <motion.button key={s} type="button" disabled={done} whileTap={{ scale: 0.92 }} transition={SPRING.pop} onClick={() => set(value + s)} aria-label={`Add ${money(s, currency, 0)}`} style={{ flex: "1 0 auto", border: 0, borderRadius: corner(999), padding: "10px 8px", font: "inherit", fontWeight: 600, fontSize: 14, cursor: done ? "default" : "pointer", background: done ? FILL3 : ACCENT, color: done ? "inherit" : ON_ACCENT, opacity: done ? 0.5 : 1 }}>+{money(s, currency, 0)}</motion.button>
        ))}
        <motion.button type="button" whileTap={{ scale: 0.92 }} transition={SPRING.pop} onClick={() => set(0)} disabled={value === 0} aria-label="Start over" style={{ flex: "0 0 auto", border: 0, borderRadius: corner(999), padding: "10px 16px", font: "inherit", fontSize: 14, cursor: value === 0 ? "default" : "pointer", background: FILL3, color: "inherit", opacity: value === 0 ? 0.4 : 1 }}>Reset</motion.button>
      </div>
    </section>
  );
}
