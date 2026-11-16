import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT } from "./tokens";

export interface SparklesProps {
  children: ReactNode;
  /** Stars alive at once. */
  count?: number;
  /** Star colour. Defaults to the accent. */
  color?: string;
  className?: string;
}

const STAR = "polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%)";
const roll = () => ({ x: Math.random() * 120 - 10, y: Math.random() * 120 - 10, s: 6 + Math.random() * 10, d: 0.9 + Math.random() * 0.9 });

function Star({ color, delay }: { color: string; delay: number }) {
  const [p, setP] = useState<ReturnType<typeof roll> | null>(null);
  useEffect(() => setP(roll()), []);
  if (!p) return null;
  return (
    <motion.span
      aria-hidden
      key={`${p.x}${p.y}`}
      initial={{ scale: 0, rotate: 0, opacity: 0 }}
      animate={{ scale: [0, 1, 0], rotate: [0, 100, 200], opacity: [0, 1, 0] }}
      transition={{ duration: p.d, delay, ease: "easeInOut" }}
      onAnimationComplete={() => setP(roll())}
      style={{ position: "absolute", left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, marginLeft: -p.s / 2, marginTop: -p.s / 2, background: color, clipPath: STAR, pointerEvents: "none" }}
    />
  );
}

/** Stars blink in and out around whatever you wrap, each on its own clock, each landing somewhere new. Nothing for reduced motion. */
export function Sparkles({ children, count = 7, color = ACCENT, className }: SparklesProps) {
  const reduce = useReducedMotion();
  return (
    <span className={className} style={{ position: "relative", display: "inline-block" }}>
      {!reduce && Array.from({ length: count }, (_, i) => <Star key={i} color={color} delay={(i / count) * 1.4} />)}
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
}
