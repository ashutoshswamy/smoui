import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, FILL3, ON_ACCENT, SPRING } from "./tokens";
import { Paths } from "./icon";

export interface StepperProps {
  steps: string[];
  /** Zero-based current step. */
  current?: number;
  defaultCurrent?: number;
  onChange?: (step: number) => void;
  className?: string;
}

/** Progress steps. The bar between them fills on a spring, finished steps swap their number for a tick, and finished steps are buttons you can go back to. */
export function Stepper({ steps, current, defaultCurrent = 0, onChange, className }: StepperProps) {
  const [inner, setInner] = useState(defaultCurrent);
  const cur = current ?? inner;
  const reduce = useReducedMotion();
  const go = (i: number) => { setInner(i); onChange?.(i); };
  const ol = useRef<HTMLOListElement>(null);
  const [compact, setCompact] = useState(false); // too narrow for every label: only the current step keeps its name
  useLayoutEffect(() => {
    const el = ol.current;
    if (!el) return;
    const need = steps.reduce((n, t) => n + 40 + t.length * 7.6, 0) + (steps.length - 1) * 40; // circle + gap + label, plus the shortest bar and its margins
    const m = () => setCompact(el.clientWidth < need);
    m();
    const ro = new ResizeObserver(m);
    ro.observe(el);
    return () => ro.disconnect();
  }, [steps]);

  return (
    <ol ref={ol} className={className} style={{ display: "flex", listStyle: "none", margin: 0, padding: 0, width: "100%", minWidth: 0 }}>
      {steps.map((s, i) => {
        const done = i < cur, on = i === cur;
        return (
          <li key={s} aria-current={on ? "step" : undefined} style={{ display: "flex", alignItems: "center", flex: i === steps.length - 1 ? "0 0 auto" : 1 }}>
            <button
              type="button"
              disabled={!done}
              onClick={() => go(i)}
              style={{ display: "inline-flex", alignItems: "center", gap: 10, border: 0, background: "none", color: "inherit", font: "inherit", padding: 0, cursor: done ? "pointer" : "default" }}
            >
              <motion.span
                animate={{ background: done || on ? ACCENT : FILL3, color: done || on ? ON_ACCENT : "inherit", scale: on && !reduce ? [1, 1.15, 1] : 1 }}
                transition={{ background: { duration: reduce ? 0 : 0.2 }, scale: { duration: 0.3 } }}
                style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: 999, fontSize: 13, fontWeight: 600, fontVariantNumeric: "tabular-nums", flexShrink: 0 }}
              >
                {done ? (
                  <motion.svg key="t" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <motion.g initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={SPRING.calm}><Paths name="check" /></motion.g>
                  </motion.svg>
                ) : i + 1}
              </motion.span>
              <span style={compact && !on ? { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" } : { fontSize: 14, fontWeight: on ? 600 : 500, opacity: on || done ? 1 : 0.55, whiteSpace: "nowrap", transition: "opacity .2s" }}>{s}</span>
            </button>
            {i < steps.length - 1 && (
              <span aria-hidden style={{ position: "relative", flex: 1, height: 4, margin: compact ? "0 8px" : "0 14px", borderRadius: 999, background: FILL3, overflow: "hidden", minWidth: 12 }}>
                <motion.span initial={false} animate={{ scaleX: done ? 1 : 0 }} transition={reduce ? { duration: 0 } : SPRING.calm} style={{ position: "absolute", inset: 0, background: ACCENT, transformOrigin: "left" }} />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
