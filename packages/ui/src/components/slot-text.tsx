import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface SlotTextProps {
  text: string;
  /** Rows each letter spins through before it lands. */
  spins?: number;
  /** Replay when the pointer enters. */
  replayOnHover?: boolean;
  className?: string;
}

const POOL = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LH = "1.2em";
const rnd = (seed: number) => { const x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x); };

/** Each letter is a slot reel: it spins through random letters and lands on the right one, left to right. Plays on scroll-in; hover replays. */
export function SlotText({ text, spins = 7, replayOnHover = true, className }: SlotTextProps) {
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  return (
    <span className={className} aria-label={text} onPointerEnter={replayOnHover ? () => setRun((r) => r + 1) : undefined} style={{ display: "inline-flex", whiteSpace: "pre" }}>
      {[...text].map((c, i) => {
        if (c === " ") return <span key={i} aria-hidden style={{ display: "inline-block", height: LH, lineHeight: LH }}>{" "}</span>;
        const reel = Array.from({ length: spins }, (_, k) => POOL[Math.floor(rnd(i * 31 + k + run * 7) * POOL.length)]).concat(c);
        return (
          <span key={`${run}-${i}`} aria-hidden style={{ position: "relative", display: "inline-block", height: LH, lineHeight: LH, overflow: "hidden" }}>
            <span style={{ opacity: 0 }}>{c}</span>
            <motion.span
              initial={reduce ? false : { y: 0 }}
              whileInView={{ y: `-${((reel.length - 1) / reel.length) * 100}%` }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 80, damping: 15, delay: i * 0.05 }}
              style={{ position: "absolute", left: 0, top: 0, display: "flex", flexDirection: "column", alignItems: "center", width: "100%", ...(reduce ? { transform: `translateY(-${((reel.length - 1) / reel.length) * 100}%)` } : {}) }}
            >
              {reel.map((ch, k) => <span key={k} style={{ height: LH, lineHeight: LH }}>{ch}</span>)}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
