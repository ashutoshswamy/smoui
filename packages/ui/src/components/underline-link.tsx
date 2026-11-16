import type { AnchorHTMLAttributes } from "react";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SPRING } from "./tokens";
import { Icon } from "./icon";

export interface UnderlineLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Show an arrow that nudges forward on hover. */
  arrow?: boolean;
}

/** A link whose underline draws in from the left and leaves out the right, so it always travels the way you moved. */
export function UnderlineLink({ arrow = false, children, className, onPointerEnter, onPointerLeave, onFocus, onBlur, ...rest }: UnderlineLinkProps) {
  const [on, setOn] = useState(false);
  const reduce = useReducedMotion();
  return (
    <a
      {...rest}
      className={className}
      onPointerEnter={(e) => { setOn(true); onPointerEnter?.(e); }}
      onPointerLeave={(e) => { setOn(false); onPointerLeave?.(e); }}
      onFocus={(e) => { setOn(true); onFocus?.(e); }}
      onBlur={(e) => { setOn(false); onBlur?.(e); }}
      style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 6, color: "inherit", textDecoration: "none", paddingBottom: 3, ...rest.style }}
    >
      {children}
      {arrow && (
        <motion.span aria-hidden animate={{ x: on && !reduce ? 4 : 0 }} transition={SPRING.pop} style={{ display: "grid" }}>
          <Icon name="arrowRight" size={16} strokeWidth={2} />
        </motion.span>
      )}
      <motion.span
        aria-hidden
        initial={false}
        animate={{ scaleX: on ? 1 : 0 }}
        transition={reduce ? { duration: 0 } : SPRING.lead}
        style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 2, borderRadius: 1, background: "currentColor", transformOrigin: on ? "0% 50%" : "100% 50%" }}
      />
    </a>
  );
}
