import { motion, useReducedMotion } from "motion/react";
import { ACCENT, SPRING, tone } from "./tokens";

export interface TextHighlightProps {
  text: string;
  /** Substrings of `text` to highlight. */
  marks: string[];
  /** Highlight color. Defaults to a soft tone of the accent. */
  color?: string;
  className?: string;
}

/** A marker pen that swipes behind chosen phrases when the text scrolls into view, one after another. */
export function TextHighlight({ text, marks, color, className }: TextHighlightProps) {
  const reduce = useReducedMotion();
  const esc = marks.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = esc.length ? text.split(new RegExp(`(${esc.join("|")})`, "g")) : [text];
  let k = 0;
  return (
    <span className={className}>
      {parts.map((p, i) =>
        marks.includes(p) ? (
          <span key={i} style={{ position: "relative", display: "inline", whiteSpace: "pre-wrap" }}>
            <motion.span
              aria-hidden
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ ...SPRING.calm, delay: 0.25 + k++ * 0.25 }}
              style={{ position: "absolute", left: "-0.12em", right: "-0.12em", top: "0.12em", bottom: "0.02em", borderRadius: "0.3em", background: color ?? tone(28), transformOrigin: "0 50%", zIndex: 0 }}
            />
            <span style={{ position: "relative", zIndex: 1, color: color ? "inherit" : ACCENT, mixBlendMode: "normal" }}>{p}</span>
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </span>
  );
}
