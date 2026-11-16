import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SPRING } from "./tokens";

export interface WordRollProps {
  words: string[];
  /** Seconds each word stays. */
  interval?: number;
  className?: string;
}

const roll = { default: SPRING.soft, opacity: { duration: 0.25 }, filter: { duration: 0.25 } } as const;

/** Cycles through words, each rolling in from below while the last rolls out. The line resizes on a spring. */
export function WordRoll({ words, interval = 2.2, className }: WordRollProps) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || words.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), interval * 1000);
    return () => clearInterval(t);
  }, [reduce, words.length, interval]);

  return (
    <motion.span
      layout={!reduce}
      aria-label={words.join(", ")}
      className={className}
      transition={SPRING.calm}
      // overflow: clip (not hidden) keeps the text on the surrounding baseline; the padding is cancelled by the negative margin so descenders are not cut
      style={{ display: "inline-flex", overflow: "clip", verticalAlign: "baseline", paddingBlock: "0.15em", marginBlock: "-0.15em" }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          aria-hidden
          initial={reduce ? false : { y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={reduce ? undefined : { y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={roll}
          style={{ display: "inline-block", whiteSpace: "nowrap" }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
