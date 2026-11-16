import type { CSSProperties, ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FADE_BLUR } from "./tokens";

/** A value that rises in as the old one lifts away, with a touch of blur. Re-keys on `k`. Internal: not exported from the package. */
export function Swap({ k, children, style }: { k: string | number; children: ReactNode; style?: CSSProperties }) {
  const reduce = useReducedMotion();
  return (
    <span style={{ position: "relative", display: "inline-grid", ...style }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={k} initial={reduce ? false : { y: 8, opacity: 0, filter: "blur(3px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={reduce ? { opacity: 0 } : { y: -8, opacity: 0, filter: "blur(3px)" }} transition={FADE_BLUR} style={{ display: "block", whiteSpace: "nowrap" }}>{children}</motion.span>
      </AnimatePresence>
    </span>
  );
}
