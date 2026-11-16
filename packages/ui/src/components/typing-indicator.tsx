import { motion, useReducedMotion } from "motion/react";
import { FILL2, SPRING } from "./tokens";

export interface TypingIndicatorProps {
  /** Dot size in px. */
  size?: number;
  /** Wrap the dots in a chat-bubble pill. */
  bubble?: boolean;
  /** Screen-reader status text. */
  label?: string;
  className?: string;
}

/**
 * Three dots passing a bounce along. Each hops fast, lands with a small squash, then rests before the next hop,
 * so the wave breathes instead of treadmilling. The bubble pops in on mount. Still dots under reduced motion.
 */
export function TypingIndicator({ size = 7, bubble = true, label = "Typing", className }: TypingIndicatorProps) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      role="status"
      aria-label={label}
      className={className}
      initial={reduce ? false : { opacity: 0, scale: 0.7, y: 6, filter: "blur(3px)" }}
      animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      transition={{ default: SPRING.pop, opacity: { duration: 0.2 }, filter: { duration: 0.2 } }}
      style={{ display: "inline-flex", alignItems: "center", gap: size * 0.7, padding: bubble ? `${size * 1.5}px ${size * 1.9}px` : 0, borderRadius: 999, background: bubble ? FILL2 : "transparent", transformOrigin: "left bottom" }}
    >
      {[0, 1, 2].map((i) => (
        <motion.i
          key={i}
          aria-hidden
          animate={reduce ? { opacity: 0.55 } : {
            y: [0, -size * 0.95, 0, 0],
            scaleY: [1, 1.12, 0.78, 1],
            scaleX: [1, 0.92, 1.12, 1],
            opacity: [0.4, 1, 0.7, 0.4],
          }}
          transition={{ duration: 1.35, repeat: Infinity, delay: 0.3 + i * 0.17, times: [0, 0.2, 0.36, 1], ease: ["easeOut", "easeIn", "easeOut"] }}
          style={{ display: "block", width: size, height: size, borderRadius: 999, background: "currentColor", transformOrigin: "50% 100%" }}
        />
      ))}
    </motion.span>
  );
}
