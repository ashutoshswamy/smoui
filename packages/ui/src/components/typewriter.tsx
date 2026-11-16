import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface TypewriterProps {
  phrases: string[];
  /** Characters per second typing. */
  typeSpeed?: number;
  /** Characters per second deleting. */
  deleteSpeed?: number;
  /** Seconds to hold a finished phrase. */
  hold?: number;
  className?: string;
}

/** Types a phrase, holds it, deletes it, and moves to the next. The caret spans from descender to ascender, sits on the text baseline and scales with the font, stays solid while it works and blinks while it waits. */
export function Typewriter({ phrases, typeSpeed = 14, deleteSpeed = 30, hold = 1.6, className }: TypewriterProps) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [n, setN] = useState(reduce ? phrases[0].length : 0);
  const [mode, setMode] = useState<"type" | "hold" | "delete">("type");

  useEffect(() => {
    if (reduce || phrases.length < 1) return;
    const p = phrases[i];
    let t: ReturnType<typeof setTimeout>;
    if (mode === "type") t = n < p.length ? setTimeout(() => setN(n + 1), 1000 / typeSpeed + Math.random() * 40) : setTimeout(() => setMode("hold"), 0);
    else if (mode === "hold") t = setTimeout(() => setMode(phrases.length > 1 ? "delete" : "hold"), hold * 1000);
    else t = n > 0 ? setTimeout(() => setN(n - 1), 1000 / deleteSpeed) : setTimeout(() => { setI((i + 1) % phrases.length); setMode("type"); }, 250);
    return () => clearTimeout(t);
  }, [n, mode, i, phrases, typeSpeed, deleteSpeed, hold, reduce]);

  const waiting = mode === "hold";
  return (
    <span className={className} style={{ display: "inline-block", whiteSpace: "pre-wrap" }}>
      <span className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{phrases.join(". ")}</span>
      <span aria-hidden>{phrases[i].slice(0, n)}</span>
      <motion.span aria-hidden animate={waiting && !reduce ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }} transition={waiting ? { duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] } : { duration: 0 }} style={{ display: "inline-block", width: "0.075em", height: "1em", marginLeft: "0.06em", background: "currentColor", verticalAlign: "-0.2em", borderRadius: "0.04em" }} />
    </span>
  );
}
