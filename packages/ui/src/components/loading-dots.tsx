import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface LoadingDotsProps {
  /** Dot diameter in px. Default 6. */
  size?: number;
  /** Text before the dots, e.g. "Saving". The dots follow it like an ellipsis. */
  children?: ReactNode;
  /** Accessible name when there is no text. */
  label?: string;
  className?: string;
}

/** Three dots that swell in turn, then settle. Alone it is a loader; after a word it is a living ellipsis. Still under reduced motion. */
export function LoadingDots({ size = 6, children, label = "Loading", className }: LoadingDotsProps) {
  const reduce = useReducedMotion();
  return (
    <span role="status" aria-label={typeof children === "string" ? children : label} className={className} style={{ display: "inline-flex", alignItems: "baseline", gap: children ? "0.3em" : 0 }}>
      {children && <span>{children}</span>}
      <span aria-hidden style={{ display: "inline-flex", alignItems: "center", gap: size * 0.55, height: Math.max(size * 2, 12), alignSelf: children ? "flex-end" : undefined, paddingBottom: children ? "0.28em" : 0 }}>
        {[0, 1, 2].map((i) => (
          <motion.i key={i} initial={false} animate={reduce ? { opacity: 0.6 } : { scale: [1, 1.5, 1, 1], opacity: [0.35, 1, 0.35, 0.35] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", times: [0, 0.25, 0.5, 1], delay: i * 0.16 }}
            style={{ display: "block", width: size, height: size, borderRadius: "50%", background: "currentColor" }} />
        ))}
      </span>
    </span>
  );
}
