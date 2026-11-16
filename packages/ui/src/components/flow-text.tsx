import { motion, useReducedMotion } from "motion/react";
import { ACCENT } from "./tokens";

export interface FlowTextProps {
  text: string;
  /** Gradient stops. Defaults to tones of the accent. */
  colors?: string[];
  /** Seconds per loop. */
  duration?: number;
  className?: string;
}

/** Text filled with a slowly flowing gradient. The ends match, so the loop never jumps. */
export function FlowText({ text, colors, duration = 6, className }: FlowTextProps) {
  const reduce = useReducedMotion();
  const c = colors ?? [ACCENT, `color-mix(in srgb, ${ACCENT} 40%, CanvasText)`, ACCENT];
  const loop = [...c, c[0]].slice(0, c.length + 1).join(", ");
  return (
    <motion.span
      className={className}
      animate={reduce ? undefined : { backgroundPosition: ["0% 50%", "200% 50%"] }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
      style={{ display: "inline-block", backgroundImage: `linear-gradient(90deg, ${loop}, ${c[0]})`, backgroundSize: "200% 100%", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", WebkitTextFillColor: "transparent" }}
    >
      {text}
    </motion.span>
  );
}
