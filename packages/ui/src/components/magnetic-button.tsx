import type { ReactNode } from "react";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export interface MagneticButtonProps {
  children: ReactNode;
  /** 0-1, how far the button follows the cursor. */
  strength?: number;
  className?: string;
  onClick?: () => void;
}

const S = { stiffness: 260, damping: 20, mass: 0.6 };

/** Button that leans toward the cursor, its label drifting a little further, and settles back on leave. */
export function MagneticButton({ children, strength = 0.35, className, onClick }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), S);
  const y = useSpring(useMotionValue(0), S);
  const lx = useSpring(useMotionValue(0), S);
  const ly = useSpring(useMotionValue(0), S);

  const lean = (dx: number, dy: number) => {
    x.set(dx * strength);
    y.set(dy * strength);
    lx.set(dx * strength * 0.5);
    ly.set(dy * strength * 0.5);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      className={className}
      style={{ x, y }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 520, damping: 16 }}
      onClick={onClick}
      onPointerMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        lean(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      }}
      onPointerLeave={() => lean(0, 0)}
    >
      <motion.span style={{ display: "block", x: lx, y: ly }}>{children}</motion.span>
    </motion.button>
  );
}
