import { motion, useReducedMotion } from "motion/react";

export interface ShimmerTextProps {
  text: string;
  /** Seconds per sweep. */
  duration?: number;
  className?: string;
}

const MASK = "linear-gradient(100deg, transparent 35%, #000 50%, transparent 65%)";

/** Text with a light sweeping across it, the "working on it" look. Plain text under reduced motion. */
export function ShimmerText({ text, duration = 1.8, className }: ShimmerTextProps) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className} style={{ opacity: 0.7 }}>{text}</span>;
  return (
    <span className={className} aria-label={text} style={{ position: "relative", display: "inline-block" }}>
      <span aria-hidden style={{ opacity: 0.4 }}>{text}</span>
      <motion.span
        aria-hidden
        animate={{ maskPosition: ["150% 0", "-50% 0"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        style={{ position: "absolute", left: 0, top: 0, whiteSpace: "nowrap", WebkitMaskImage: MASK, maskImage: MASK, WebkitMaskSize: "250% 100%", maskSize: "250% 100%", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" }}
      >
        {text}
      </motion.span>
    </span>
  );
}
