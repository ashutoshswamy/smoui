import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, ON_ACCENT, SPRING } from "./tokens";
import { Paths } from "./icon";

export interface ArrowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

const Arrow = () => (
  <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <Paths name="arrowRight" />
  </svg>
);

/** Label with an arrow chip. On hover the arrow exits right as a second one enters from the left, and the chip grows to hold the label's edge. */
export function ArrowButton({ children, onClick, className }: ArrowButtonProps) {
  const reduce = useReducedMotion();
  const out = reduce ? {} : { x: 36 };
  const inn = reduce ? {} : { x: 0 };
  return (
    <motion.button
      type="button"
      className={className}
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      whileTap={{ scale: 0.97 }}
      transition={SPRING.pop}
      style={{ display: "inline-flex", alignItems: "center", gap: 14, border: 0, background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", cursor: "pointer", borderRadius: corner(999), padding: "6px 6px 6px 24px" }}
    >
      <span style={{ whiteSpace: "nowrap" }}>{children}</span>
      <motion.span
        variants={{ rest: { scale: 1 }, hover: { scale: reduce ? 1 : 1.08 } }}
        transition={SPRING.settle}
        style={{ position: "relative", overflow: "hidden", display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: 999, background: ACCENT, color: ON_ACCENT }}
      >
        <motion.span variants={{ rest: { x: 0 }, hover: out }} transition={SPRING.soft} style={{ display: "grid", placeItems: "center", gridArea: "1 / 1" }}><Arrow /></motion.span>
        <motion.span aria-hidden variants={{ rest: { x: reduce ? 0 : -36 }, hover: inn }} transition={SPRING.soft} style={{ display: "grid", placeItems: "center", gridArea: "1 / 1", visibility: reduce ? "hidden" : "visible" }}><Arrow /></motion.span>
      </motion.span>
    </motion.button>
  );
}
