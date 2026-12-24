import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL1, FILL3, MONO, POSITIVE, SPRING } from "./tokens";
import { ICONS } from "./icons";

export interface ToolStep {
  label: string;
  /** Small text shown once the step is running or done. */
  detail?: string;
}

export interface ToolStepsProps {
  steps: ToolStep[];
  /** Controlled: index of the running step. Earlier ones are done; >= steps.length means all done. Without it the list plays itself. */
  active?: number;
  /** Seconds each step runs when playing itself. */
  stepEvery?: number;
  /** Replay a few seconds after finishing (for demos). */
  loop?: boolean;
  className?: string;
}

/** Agent tool-call log. Steps run one at a time: a spinner turns into a drawn check, the connector fills, and details fade in. */
export function ToolSteps({ steps, active, stepEvery = 1.2, loop = false, className }: ToolStepsProps) {
  const reduce = useReducedMotion();
  const [auto, setAuto] = useState(0);
  const [run, setRun] = useState(0);
  const cur = active ?? auto;

  useEffect(() => {
    if (active !== undefined) return;
    if (reduce) { setAuto(steps.length); return; }
    setAuto(0);
    const t = steps.map((_, i) => setTimeout(() => setAuto(i + 1), (i + 1) * stepEvery * 1000));
    if (loop) t.push(setTimeout(() => setRun((r) => r + 1), (steps.length * stepEvery + 3) * 1000));
    return () => t.forEach(clearTimeout);
  }, [active, steps.length, stepEvery, loop, run, reduce]);

  return (
    <ol className={className} aria-label="Progress" style={{ margin: 0, padding: 16, listStyle: "none", width: "100%", maxWidth: 340, borderRadius: corner(20), background: FILL1, boxShadow: EDGE, display: "grid" }}>
      {steps.map((s, i) => {
        const state = i < cur ? "done" : i === cur ? "run" : "wait";
        return (
          <li key={s.label} aria-current={state === "run" ? "step" : undefined} style={{ position: "relative", display: "flex", gap: 12, paddingBottom: i === steps.length - 1 ? 0 : 18 }}>
            {i < steps.length - 1 && (
              <span aria-hidden style={{ position: "absolute", left: 11, top: 26, bottom: 2, width: 2, borderRadius: 1, background: FILL3, overflow: "hidden" }}>
                <motion.span initial={false} animate={{ scaleY: state === "done" ? 1 : 0 }} transition={reduce ? { duration: 0 } : SPRING.calm} style={{ display: "block", width: "100%", height: "100%", background: POSITIVE, transformOrigin: "top" }} />
              </span>
            )}
            <span style={{ position: "relative", width: 24, height: 24, flexShrink: 0, display: "grid", placeItems: "center" }}>
              <motion.span aria-hidden initial={false} animate={{ scale: state === "done" ? 1 : 0.6, background: state === "done" ? POSITIVE : "rgba(0,0,0,0)" }} transition={SPRING.pop} style={{ position: "absolute", inset: 0, borderRadius: corner(999), background: state === "done" ? POSITIVE : FILL3, ...(state === "done" ? {} : {}) }} />
              {state === "wait" && <span aria-hidden style={{ width: 8, height: 8, borderRadius: 999, background: FILL3, position: "relative" }} />}
              {state === "run" && (
                <motion.svg aria-hidden viewBox="0 0 24 24" width="24" height="24" fill="none" strokeWidth="2.5" strokeLinecap="round" style={{ color: ACCENT, position: "relative" }} animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}>
                  <circle cx="12" cy="12" r="8" stroke="currentColor" strokeOpacity="0.2" /><circle cx="12" cy="12" r="8" stroke="currentColor" strokeDasharray="12 40" />
                </motion.svg>
              )}
              {state === "done" && (
                <svg aria-hidden viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#04140a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ position: "relative" }}>
                  <motion.path d={ICONS.check[0].d} initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.25, delay: 0.1 }} />
                </svg>
              )}
            </span>
            <span style={{ display: "grid", gap: 2, paddingTop: 2, fontSize: 14, opacity: state === "wait" ? 0.45 : 1, transition: "opacity .25s" }}>
              <span style={{ fontWeight: 500 }}>{s.label}</span>
              <AnimatePresence initial={false}>
                {s.detail && state !== "wait" && (
                  <motion.span key="d" initial={reduce ? false : { opacity: 0, y: -4, filter: "blur(3px)" }} animate={{ opacity: 0.6, y: 0, filter: "blur(0px)" }} transition={FADE_BLUR} style={{ fontSize: 12, fontFamily: MONO }}>{s.detail}</motion.span>
                )}
              </AnimatePresence>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
