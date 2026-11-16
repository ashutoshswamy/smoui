import type { ReactNode } from "react";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface RippleProps {
  children: ReactNode;
  /** Ripple colour. Defaults to the text colour, at low strength. */
  color?: string;
  className?: string;
}

/** Wrap any surface. A press sends a soft circle out from the exact point of contact, sized to reach the farthest corner. */
export function Ripple({ children, color = "currentColor", className }: RippleProps) {
  const [drops, setDrops] = useState<{ id: number; x: number; y: number; r: number }[]>([]);
  const reduce = useReducedMotion();

  return (
    <div
      className={className}
      onPointerDown={(e) => {
        if (reduce) return;
        const b = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - b.left, y = e.clientY - b.top;
        const r = Math.hypot(Math.max(x, b.width - x), Math.max(y, b.height - y));
        setDrops((d) => [...d, { id: performance.now(), x, y, r }]);
      }}
      style={{ position: "relative", overflow: "hidden", isolation: "isolate" }}
    >
      {children}
      {drops.map((d) => (
        <motion.span
          key={d.id}
          aria-hidden
          initial={{ scale: 0, opacity: 0.22 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ scale: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 0.65, ease: "easeIn" } }}
          onAnimationComplete={() => setDrops((all) => all.filter((x) => x.id !== d.id))}
          style={{ position: "absolute", left: d.x - d.r, top: d.y - d.r, width: d.r * 2, height: d.r * 2, borderRadius: 999, background: color, pointerEvents: "none", zIndex: -1 }}
        />
      ))}
    </div>
  );
}
