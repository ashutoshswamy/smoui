import { motion, useReducedMotion } from "motion/react";
import { ACCENT, FILL2 } from "./tokens";

export interface SpinnerProps {
  size?: number;
  label?: string;
  className?: string;
}

/**
 * A single round-capped arc that breathes while it turns: it starts as a dot, stretches into most of the ring,
 * then its tail catches the head and it shrinks back, so the motion never looks like a plain loop.
 * Drawn as an SVG stroke (dash length and offset only, no layout), crisp at any size. Reduced motion leaves a still arc.
 */
export function Spinner({ size = 24, label = "Loading", className }: SpinnerProps) {
  const reduce = useReducedMotion();
  const t = Math.max(2, Math.round(size / 8));
  const r = (size - t) / 2;
  const c = size / 2;
  return (
    <span role="status" aria-label={label} className={className} style={{ display: "inline-block", width: size, height: size, flexShrink: 0 }}>
      <motion.svg
        aria-hidden
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ display: "block", overflow: "visible", rotate: reduce ? -90 : undefined }}
        initial={false}
        animate={reduce ? undefined : { rotate: [-90, 270] }}
        transition={{ duration: 1.4, ease: "linear", repeat: Infinity }}
      >
        <circle cx={c} cy={c} r={r} fill="none" strokeWidth={t} style={{ stroke: FILL2 }} />
        <motion.circle
          cx={c}
          cy={c}
          r={r}
          fill="none"
          strokeWidth={t}
          strokeLinecap="round"
          pathLength={1}
          style={{ stroke: ACCENT }}
          initial={false}
          animate={reduce ? { strokeDasharray: "0.6 1", strokeDashoffset: 0 } : { strokeDasharray: ["0.01 1", "0.7 1", "0.7 1"], strokeDashoffset: [0, -0.28, -0.99] }}
          transition={reduce ? { duration: 0 } : { duration: 1.4, times: [0, 0.5, 1], ease: "easeInOut", repeat: Infinity }}
        />
      </motion.svg>
    </span>
  );
}
