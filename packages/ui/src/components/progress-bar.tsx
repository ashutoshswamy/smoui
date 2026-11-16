import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, FILL2, ON_ACCENT, POSITIVE, SPRING } from "./tokens";
import { Icon } from "./icon";
import { RollingNumber } from "./rolling-number";

export interface ProgressBarProps {
  /** Progress so far. Leave out for an indeterminate bar that sweeps until you know. */
  value?: number;
  max?: number;
  label?: string;
  /** Show the label and a rolling percentage above the bar. */
  showValue?: boolean;
  /** Bar thickness in px. Default 10. */
  height?: number;
  className?: string;
}

/**
 * Progress that moves like it means it. The fill slides in on a spring with its round end intact (it is translated, never stretched),
 * diagonal stripes run along it while work continues, it turns green with a tick when done, and without a value it becomes a
 * sweeping segment instead of lying about progress.
 */
export function ProgressBar({ value, max = 100, label = "Progress", showValue = false, height = 10, className }: ProgressBarProps) {
  const reduce = useReducedMotion();
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const known = value !== undefined && Number.isFinite(value);
  const current = known ? Math.min(limit, Math.max(0, value as number)) : 0;
  const done = known && current >= limit;
  const pct = (current / limit) * 100;
  return (
    <div className={className} style={{ width: "100%" }}>
      {showValue && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 8, fontSize: 13 }}>
          <span style={{ fontWeight: 500 }}>{label}</span>
          <span aria-hidden style={{ display: "inline-flex", alignItems: "center", gap: 4, fontWeight: 600, color: done ? POSITIVE : "inherit", transition: "color .3s" }}>
            <AnimatePresence initial={false}>
              {done && <motion.span key="ok" initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} transition={SPRING.pop} style={{ display: "inline-grid" }}><Icon name="check" size={14} strokeWidth={2.6} /></motion.span>}
            </AnimatePresence>
            {known ? <span style={{ display: "inline-flex" }}><RollingNumber value={Math.round(pct)} />%</span> : "Working"}
          </span>
        </div>
      )}
      <span
        role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={known ? limit : undefined} aria-valuenow={known ? current : undefined} aria-valuetext={known ? `${Math.round(pct)} percent` : "In progress"}
        style={{ position: "relative", display: "block", width: "100%", height, overflow: "hidden", borderRadius: 999, background: FILL2 }}
      >
        {known ? (
          <motion.span initial={false} animate={{ x: `${pct - 100}%` }} transition={reduce ? { duration: 0 } : SPRING.calm}
            style={{ position: "absolute", inset: 0, borderRadius: 999, background: done ? POSITIVE : ACCENT, transition: "background .4s", overflow: "hidden" }}>
            {!done && !reduce && current > 0 && (
              <motion.span aria-hidden initial={{ x: 0 }} animate={{ x: 22.63 }} transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                style={{ position: "absolute", top: 0, bottom: 0, left: -23, width: "calc(100% + 23px)", background: `repeating-linear-gradient(-45deg, color-mix(in srgb, ${ON_ACCENT} 24%, transparent) 0 8px, transparent 8px 16px)` }} />
            )}
          </motion.span>
        ) : (
          <motion.span aria-hidden initial={false} animate={reduce ? { x: "30%" } : { x: ["-100%", "260%"] }} transition={reduce ? { duration: 0 } : { duration: 1.5, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
            style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: "38%", borderRadius: 999, background: ACCENT }} />
        )}
      </span>
    </div>
  );
}
