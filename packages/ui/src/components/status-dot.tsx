import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, fill, NEGATIVE, POSITIVE, WARNING } from "./tokens";

export interface StatusDotProps {
  /** The state in words. Colour is never the only signal. */
  children: ReactNode;
  tone?: "neutral" | "accent" | "positive" | "warning" | "negative";
  /** A slow ripple, for something happening right now. */
  live?: boolean;
  className?: string;
}

const TONE = { neutral: fill(45), accent: ACCENT, positive: POSITIVE, warning: WARNING, negative: NEGATIVE } as const;

/** A coloured dot with its state written next to it. */
export function StatusDot({ children, tone = "neutral", live = false, className }: StatusDotProps) {
  const reduce = useReducedMotion();
  const dot = { position: "absolute", inset: 0, borderRadius: 999, background: TONE[tone] } as const;
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, lineHeight: 1.4 }}>
      <span aria-hidden style={{ position: "relative", width: 8, height: 8, flexShrink: 0 }}>
        {live && !reduce && <motion.span animate={{ scale: [1, 2.6], opacity: [0.45, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} style={dot} />}
        <span style={dot} />
      </span>
      {children}
    </span>
  );
}
