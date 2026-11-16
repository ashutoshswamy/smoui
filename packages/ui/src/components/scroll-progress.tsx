import { useState } from "react";
import type { RefObject } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ACCENT, FILL1, FILL3, POSITIVE, SPRING } from "./tokens";
import { Paths } from "./icon";

export interface ScrollProgressProps {
  /** Scroll container. Omit to follow the page. */
  container?: RefObject<HTMLElement | null>;
  /** "ring" is a back-to-top button; "bar" is a thin full-width reading bar. */
  variant?: "ring" | "bar";
  /** Accessible name. */
  label?: string;
  className?: string;
}

const R = 20, C = 2 * Math.PI * R;

/**
 * Reading progress. The ring pops in once you scroll, counts the percentage read, turns green at the end, and swaps to an arrow on hover or focus so it can take you back to the top.
 * The bar variant is a thin line that stretches along the top. Position either yourself (usually fixed).
 */
export function ScrollProgress({ container, variant = "ring", label = "Back to top", className }: ScrollProgressProps) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll(container ? { container } : undefined);
  const p = useSpring(scrollYProgress, reduce ? { duration: 0 } : { stiffness: 220, damping: 30 });
  const dash = useTransform(p, (v) => C * (1 - v));
  const [pct, setPct] = useState(0);
  const [near, setNear] = useState(false);
  const [on, setOn] = useState(false);
  const [peek, setPeek] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = Math.round(Math.min(1, Math.max(0, v)) * 100);
    setPct((o) => (o === n ? o : n));
    setNear(v > 0.985);
    setOn(v > 0.03);
  });

  if (variant === "bar") {
    return (
      <div role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className={className} style={{ height: 4, width: "100%", background: FILL1, overflow: "hidden", borderRadius: 2 }}>
        <motion.div style={{ scaleX: p, transformOrigin: "0 50%", height: "100%", width: "100%", background: near ? POSITIVE : ACCENT, borderRadius: 2, transition: "background .3s" }} />
      </div>
    );
  }

  const top = () => (container?.current ?? window).scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  const arrow = peek || near;

  return (
    <motion.button
      type="button"
      aria-label={`${label}. ${pct}% read`}
      className={className}
      onClick={top}
      onPointerEnter={() => setPeek(true)} onPointerLeave={() => setPeek(false)}
      onFocus={() => setPeek(true)} onBlur={() => setPeek(false)}
      initial={false}
      animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.6, y: on ? 0 : 12 }}
      whileTap={{ scale: 0.92 }}
      transition={reduce ? { duration: 0 } : SPRING.pop}
      tabIndex={on ? 0 : -1}
      style={{ pointerEvents: on ? "auto" : "none", position: "relative", display: "grid", placeItems: "center", width: 52, height: 52, padding: 0, border: 0, borderRadius: 999, background: FILL3, color: "inherit", cursor: "pointer" }}
    >
      <svg viewBox="0 0 48 48" width="52" height="52" fill="none" strokeWidth="3" strokeLinecap="round" aria-hidden style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
        <circle cx="24" cy="24" r={R} stroke="currentColor" opacity="0.12" />
        <motion.circle cx="24" cy="24" r={R} stroke={near ? POSITIVE : ACCENT} strokeDasharray={C} style={{ strokeDashoffset: dash }} />
      </svg>
      <span style={{ position: "relative", display: "grid", placeItems: "center", width: 28, height: 28 }}>
        <AnimatePresence mode="popLayout" initial={false}>
          {arrow ? (
            <motion.svg key="up" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden
              initial={{ opacity: 0, y: 10, scale: 0.7 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.7 }} transition={reduce ? { duration: 0 } : SPRING.pop}>
              <Paths name="arrowUp" />
            </motion.svg>
          ) : (
            <motion.span key="n" aria-hidden initial={{ opacity: 0, y: -10, scale: 0.7 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.7 }} transition={reduce ? { duration: 0 } : SPRING.pop}
              style={{ fontSize: 12, fontWeight: 600, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>
              {pct}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  );
}
