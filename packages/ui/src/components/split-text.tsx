import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export interface SplitTextProps {
  text: string;
  /** Animate letters or whole words. */
  by?: "chars" | "words";
  /** Seconds between pieces. */
  stagger?: number;
  /** Replay when the pointer enters. */
  replayOnHover?: boolean;
  className?: string;
}

/** Letters (or words) rise out of a mask one after another on a spring, turning slightly as they land. Runs when scrolled into view. */
export function SplitText({ text, by = "chars", stagger = 0.022, replayOnHover = false, className }: SplitTextProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [run, setRun] = useState(0);
  const words = text.split(" ");
  let n = 0;
  return (
    <span ref={ref} className={className} aria-label={text} onPointerEnter={replayOnHover ? () => setRun((r) => r + 1) : undefined} style={{ display: "inline" }}>
      {words.map((w, wi) => {
        const pieces = by === "chars" ? [...w] : [w];
        return (
          <span key={`${run}-${wi}`} aria-hidden style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingBottom: "0.14em", marginBottom: "-0.14em", whiteSpace: "pre" }}>
            {pieces.map((c, ci) => (
              <motion.span
                key={ci}
                initial={reduce ? false : { y: "115%", rotate: 8, opacity: 0 }}
                animate={inView ? { y: "0%", rotate: 0, opacity: 1 } : { y: "115%", rotate: 8, opacity: 0 }}
                transition={{ y: { type: "spring", stiffness: 260, damping: 22, delay: n++ * stagger }, rotate: { type: "spring", stiffness: 200, damping: 20, delay: n * stagger }, opacity: { duration: 0.25, delay: n * stagger } }}
                style={{ display: "inline-block", transformOrigin: "0 100%" }}
              >
                {c}
              </motion.span>
            ))}
            {wi < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </span>
  );
}
