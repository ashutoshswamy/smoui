import type { ReactNode } from "react";
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  /** Ease down to a crawl while the pointer is over it. */
  slowOnHover?: boolean;
  className?: string;
}

/** Seamless infinite loop. Speed is a spring, so hover brakes and releases smoothly. Static under reduced motion. */
export function Marquee({ children, duration = 20, reverse, slowOnHover = true, className }: MarqueeProps) {
  const reduce = useReducedMotion();
  const inner = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const speed = useSpring(1, { stiffness: 120, damping: 20 });

  useAnimationFrame((_, delta) => {
    if (reduce || !inner.current) return;
    const w = inner.current.scrollWidth / 2;
    if (!w) return;
    let p = x.get() + (reverse ? 1 : -1) * (w / duration) * (delta / 1000) * speed.get();
    if (p <= -w) p += w;
    if (p > 0) p -= w;
    x.set(p);
  });

  return (
    <div
      className={className}
      style={{ overflow: "hidden", display: "flex" }}
      onPointerEnter={() => slowOnHover && speed.set(0.15)}
      onPointerLeave={() => speed.set(1)}
    >
      <motion.div
        ref={inner}
        style={{ display: "flex", flexShrink: 0, gap: "1rem", paddingRight: "1rem", width: "max-content", x }}
      >
        {/* ponytail: content duplicated once; fine unless children are narrower than the container */}
        <div style={{ display: "flex", gap: "1rem" }}>{children}</div>
        <div style={{ display: "flex", gap: "1rem" }} aria-hidden>{children}</div>
      </motion.div>
    </div>
  );
}
