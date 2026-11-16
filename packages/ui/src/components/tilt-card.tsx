import type { ReactNode } from "react";
import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { SPRING } from "./tokens";

export interface TiltCardProps {
  children: ReactNode;
  /** Max rotation in degrees. */
  max?: number;
  className?: string;
}

const S = { stiffness: 220, damping: 20 };

/** 3D tilt following the pointer, with a soft gloss that slides the opposite way. */
export function TiltCard({ children, max = 10, className }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), S);
  const ry = useSpring(useMotionValue(0), S);
  const gx = useSpring(useMotionValue(50), S);
  const gy = useSpring(useMotionValue(50), S);
  const lift = useSpring(useMotionValue(1), SPRING.settle);
  const gloss = useMotionTemplate`radial-gradient(60% 60% at ${gx}% ${gy}%, color-mix(in srgb, currentColor 12%, transparent), transparent)`;

  return (
    <div style={{ perspective: 800 }}>
      <motion.div
        ref={ref}
        className={className}
        style={{ rotateX: rx, rotateY: ry, scale: lift, transformStyle: "preserve-3d", position: "relative" }}
        onPointerMove={(e) => {
          if (reduce || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          ry.set((px - 0.5) * max * 2);
          rx.set(-(py - 0.5) * max * 2);
          gx.set(100 - px * 100);
          gy.set(100 - py * 100);
          lift.set(1.02);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
          gx.set(50);
          gy.set(50);
          lift.set(1);
        }}
      >
        {!reduce && (
          <motion.div
            aria-hidden
            style={{ position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none", background: gloss }}
          />
        )}
        <div style={{ position: "relative" }}>{children}</div>
      </motion.div>
    </div>
  );
}
