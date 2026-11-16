import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";

export interface VelocityMarqueeProps {
  text: string;
  /** Base speed in px per second. */
  speed?: number;
  className?: string;
}

/** A big line of text that drifts on its own, speeds up and slants with how fast the page scrolls, and reverses when you scroll the other way. */
export function VelocityMarquee({ text, speed = 60, className }: VelocityMarqueeProps) {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const dir = useRef(1);
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 });
  const skew = useTransform(v, [-2400, 0, 2400], [-12, 0, 12], { clamp: true });

  useAnimationFrame((_, dt) => {
    if (reduce || !track.current) return;
    const w = track.current.scrollWidth / 4;
    if (!w) return;
    const vel = v.get();
    if (Math.abs(vel) > 40) dir.current = vel > 0 ? 1 : -1;
    const boost = 1 + Math.min(6, Math.abs(vel) / 400);
    let p = x.get() - dir.current * speed * boost * (dt / 1000);
    if (p <= -w) p += w;
    if (p > 0) p -= w;
    x.set(p);
  });

  return (
    <div className={className} role="img" aria-label={text} style={{ overflow: "hidden", width: "100%", whiteSpace: "nowrap" }}>
      <motion.div ref={track} aria-hidden style={{ display: "inline-flex", x, skewX: reduce ? 0 : skew, willChange: "transform" }}>
        {[0, 1, 2, 3].map((k) => <span key={k} style={{ paddingRight: "0.6em" }}>{text}</span>)}
      </motion.div>
    </div>
  );
}
