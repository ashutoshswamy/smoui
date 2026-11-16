import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FADE_BLUR, OBJECT } from "./tokens";

export interface IslandState {
  id: string;
  width: number;
  height: number;
  children: ReactNode;
}

export interface MorphIslandProps {
  states: IslandState[];
  /** Controlled active id. */
  value?: string;
  /** Seconds between automatic steps. 0 turns autoplay off. Stops once someone clicks it. */
  interval?: number;
  onChange?: (id: string) => void;
  className?: string;
}

/** Pill that morphs between states: width lands first, height a beat later, content swaps with a blur. Click it to step. */
export function MorphIsland({ states, value, interval = 2.8, onChange, className }: MorphIslandProps) {
  const [inner, setInner] = useState(0);
  const [manual, setManual] = useState(false);
  const reduce = useReducedMotion();
  const idx = value ? Math.max(0, states.findIndex((s) => s.id === value)) : inner;
  const cur = states[idx];
  const step = () => {
    const n = (idx + 1) % states.length;
    setInner(n);
    onChange?.(states[n].id);
  };

  useEffect(() => {
    if (!interval || manual || reduce || states.length < 2 || value) return;
    const t = setInterval(() => setInner((i) => (i + 1) % states.length), interval * 1000);
    return () => clearInterval(t);
  }, [interval, manual, reduce, states.length, value]);

  return (
    <motion.button
      type="button"
      className={className}
      aria-live="polite"
      onClick={() => { setManual(true); step(); }}
      initial={false}
      animate={{ width: cur.width, height: cur.height, borderRadius: Math.min(cur.height / 2, 32) }}
      transition={reduce ? { duration: 0 } : { width: { type: "spring", stiffness: 380, damping: 24 }, height: { type: "spring", stiffness: 300, damping: 22 }, borderRadius: { type: "spring", stiffness: 300, damping: 26 } }}
      whileTap={{ scale: 0.97 }}
      style={{ position: "relative", display: "block", border: 0, padding: 0, background: OBJECT, color: "inherit", font: "inherit", cursor: "pointer", overflow: "hidden", maxWidth: "100%" }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={cur.id}
          initial={reduce ? false : { opacity: 0, scale: 0.85, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={reduce ? undefined : { opacity: 0, scale: 0.85, filter: "blur(8px)", transition: { duration: 0.14 } }}
          transition={{ default: { type: "spring", stiffness: 380, damping: 30 }, opacity: { duration: 0.22, delay: 0.08 }, filter: { duration: 0.22, delay: 0.08 } }}
          style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "left" }}
        >
          {cur.children}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
