import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { corner } from "./tokens";

export interface AuroraProps {
  /** Content shown over the glow. */
  children?: ReactNode;
  /** Three or four colours, one per blob. */
  colors?: string[];
  /** Seconds for the slowest drift. */
  duration?: number;
  className?: string;
}

const COLORS = ["#7c5cff", "#2bd4a8", "#ff6ab0", "#38b6ff"];
const SPOTS = [
  { l: "-10%", t: "-20%", w: "70%", x: [0, 60, -20, 0], y: [0, 30, 50, 0] },
  { l: "45%", t: "-10%", w: "60%", x: [0, -50, 20, 0], y: [0, 60, 10, 0] },
  { l: "5%", t: "40%", w: "65%", x: [0, 40, 70, 0], y: [0, -40, 20, 0] },
  { l: "50%", t: "45%", w: "55%", x: [0, -30, -60, 0], y: [0, -50, -10, 0] },
];

/** Slow drifting colour behind your content. Only transforms animate, and the glow stands still with reduced motion. */
export function Aurora({ children, colors = COLORS, duration = 22, className }: AuroraProps) {
  const reduce = useReducedMotion();
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", isolation: "isolate", background: "var(--smoui-aurora-base, #0b0b12)" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, filter: "blur(70px) saturate(1.2)", opacity: 0.85 }}>
        {SPOTS.map((s, i) => (
          <motion.span
            key={i}
            animate={reduce ? undefined : { x: s.x.map((v) => `${v}%`), y: s.y.map((v) => `${v}%`) }}
            transition={{ duration: duration * (0.7 + i * 0.18), repeat: Infinity, ease: "easeInOut" }}
            style={{ position: "absolute", left: s.l, top: s.t, width: s.w, aspectRatio: "1", borderRadius: corner(999), background: colors[i % colors.length], opacity: 0.8 }}
          />
        ))}
      </div>
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
}
