import { motion, useReducedMotion } from "motion/react";
import { SPRING } from "./tokens";

export interface TextRevealProps {
  text: string;
  /** Seconds between each word. */
  stagger?: number;
  className?: string;
}

/** Words rise on a spring and unblur one by one when scrolled into view. */
export function TextReveal({ text, stagger = 0.045, className }: TextRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <p className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          aria-hidden
          style={{ display: "inline-block" }}
          initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ delay: i * stagger, y: SPRING.soft, opacity: { duration: 0.4 }, filter: { duration: 0.4 } }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </p>
  );
}
