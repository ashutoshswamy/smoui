import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL1, SPRING } from "./tokens";
import { Icon } from "./icon";
import { ShimmerText } from "./shimmer-text";

export interface ThinkingPanelProps {
  /** The reasoning lines. They appear one by one while thinking. */
  steps: string[];
  /** Controlled state. Without it the panel plays through once on its own. */
  status?: "thinking" | "done";
  /** Seconds between steps while thinking. */
  stepEvery?: number;
  /** Start over a few seconds after finishing (for demos). */
  loop?: boolean;
  className?: string;
}

/** A reasoning disclosure. While thinking it shimmers and reveals lines; when done it folds into "Thought for Ns" and opens on click. */
export function ThinkingPanel({ steps, status, stepEvery = 1.1, loop = false, className }: ThinkingPanelProps) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(status === "done" ? steps.length : 0);
  const [run, setRun] = useState(0);
  const [open, setOpen] = useState(false);
  const done = status ? status === "done" : shown >= steps.length;
  const secs = Math.max(1, Math.round(steps.length * stepEvery));

  useEffect(() => {
    if (status) { setShown(status === "done" ? steps.length : Math.max(shown, 1)); return; }
    if (reduce) { setShown(steps.length); return; }
    setShown(0);
    const timers = steps.map((_, i) => setTimeout(() => setShown(i + 1), (i + 1) * stepEvery * 1000));
    if (loop) timers.push(setTimeout(() => setRun((r) => r + 1), (steps.length * stepEvery + 3.2) * 1000));
    return () => timers.forEach(clearTimeout);
  }, [status, steps.length, stepEvery, loop, run, reduce]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (!done) setOpen(false); }, [done]);
  const expanded = !done || open;

  return (
    <div className={className} style={{ width: "100%", maxWidth: 360, borderRadius: corner(20), background: FILL1, boxShadow: EDGE, overflow: "hidden" }}>
      <button
        type="button"
        aria-expanded={expanded}
        disabled={!done}
        onClick={() => setOpen((o) => !o)}
        style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", border: 0, background: "transparent", color: "inherit", font: "inherit", fontSize: 14, textAlign: "left", cursor: done ? "pointer" : "default" }}
      >
        <motion.span animate={reduce || done ? { rotate: 0, scale: 1 } : { rotate: [0, 12, -12, 0], scale: [1, 1.15, 1] }} transition={done ? SPRING.pop : { duration: 1.6, repeat: Infinity }} style={{ display: "grid", opacity: 0.8 }}>
          <Icon name="sparkles" size={18} />
        </motion.span>
        <span style={{ flex: 1, position: "relative", height: 20, overflow: "hidden" }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={done ? "done" : "busy"} initial={reduce ? false : { y: 14, opacity: 0, filter: "blur(3px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={reduce ? undefined : { y: -14, opacity: 0, filter: "blur(3px)" }} transition={FADE_BLUR} style={{ display: "block", lineHeight: "20px", fontWeight: 500 }}>
              {done ? `Thought for ${secs}s` : <ShimmerText text="Thinking…" />}
            </motion.span>
          </AnimatePresence>
        </span>
        <motion.span animate={{ rotate: expanded ? 180 : 0, opacity: done ? 0.6 : 0 }} transition={SPRING.pop} style={{ display: "grid" }}><Icon name="chevronDown" size={16} /></motion.span>
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.ul
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ height: SPRING.calm, opacity: { duration: 0.2 } }}
            style={{ margin: 0, padding: "0 16px", listStyle: "none", overflow: "hidden", fontSize: 13 }}
          >
            <li style={{ height: 0 }} />
            {steps.slice(0, shown).map((s) => (
              <motion.li key={s} initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(3px)" }} animate={{ opacity: 0.75, y: 0, filter: "blur(0px)" }} transition={FADE_BLUR} style={{ padding: "4px 0 4px 28px", position: "relative", lineHeight: 1.5 }}>
                <span aria-hidden style={{ position: "absolute", left: 8, top: 12, width: 5, height: 5, borderRadius: 999, background: "currentColor", opacity: 0.5 }} />
                {s}
              </motion.li>
            ))}
            <li style={{ height: 12 }} />
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
