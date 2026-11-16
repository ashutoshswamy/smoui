import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SPRING } from "./tokens";

// Columns are clipped with clip-path, not overflow: an overflow-hidden inline box takes its bottom edge as its baseline,
// which would drop the number below the text around it. Clipped this way the baseline is the digits' own.
const LH = "1.2em"; // column height: room for tops and descenders, and it centers digits in their line

/**
 * Digits roll vertically to their value on a spring; a carry ripples left.
 * Each column springs to the width of its own digit, so proportional fonts keep
 * natural spacing ("199" does not gain a gap after the 1). Separators sit in the
 * same boxes, so everything shares one baseline. Screen readers get the plain number. Internal.
 */
export function RollingNumber({ value, className }: { value: number; className?: string }) {
  const reduce = useReducedMotion();
  const text = Math.max(0, Math.round(value)).toLocaleString("en-US");
  const chars = text.split("");
  const probe = useRef<HTMLSpanElement>(null);
  const [wd, setWd] = useState<number[] | null>(null);
  let col = 0;

  useLayoutEffect(() => {
    const m = () => {
      const el = probe.current;
      if (!el) return;
      // Layout pixels, not painted ones: a parent that is still scaled to zero (a badge popping in) must not collapse every column to nothing.
      const k = el.offsetWidth ? el.getBoundingClientRect().width / el.offsetWidth : 0;
      setWd(Array.from(el.children).map((c) => { const e = c as HTMLElement; return k > 0.01 ? e.getBoundingClientRect().width / k : e.offsetWidth; }));
    };
    m();
    document.fonts?.ready.then(m);
  }, []);

  const box = { display: "inline-block", height: LH, lineHeight: LH } as const;
  return (
    <span className={className} aria-label={text} style={{ position: "relative", display: "inline-flex", alignItems: "baseline" }}>
      <span aria-hidden ref={probe} style={{ position: "absolute", visibility: "hidden", whiteSpace: "nowrap", pointerEvents: "none", left: 0, top: 0 }}>
        {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
      </span>
      {!wd && <span style={{ ...box, whiteSpace: "nowrap" }}>{text}</span>}
      {wd && chars.map((ch, i) => {
        if (!/\d/.test(ch)) return <span key={`s${chars.length - i}`} aria-hidden style={box}>{ch}</span>;
        const d = Number(ch), delay = col++ * 0.04;
        return (
          // keyed from the right so the ones column keeps its identity when a digit is added
          <motion.span
            key={chars.length - i}
            aria-hidden
            initial={false}
            animate={{ width: wd[d] }}
            transition={reduce ? { duration: 0 } : { ...SPRING.calm, delay }}
            style={{ ...box, clipPath: "inset(0)" }}
          >
            <motion.span
              initial={false}
              animate={{ y: `${-d * 10}%` }}
              transition={reduce ? { duration: 0 } : { ...SPRING.settle, delay }}
              style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}
            >
              {Array.from({ length: 10 }, (_, n) => <span key={n} style={{ height: LH, lineHeight: LH }}>{n}</span>)}
            </motion.span>
          </motion.span>
        );
      })}
    </span>
  );
}
