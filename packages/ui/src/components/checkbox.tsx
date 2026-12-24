import type { ReactNode } from "react";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, FILL3, ON_ACCENT, SPRING } from "./tokens";

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Visible label. Clicking it toggles too. */
  children: ReactNode;
  className?: string;
}

/** Box that squashes on press, fills with the accent, and draws its tick in. Real checkbox semantics. */
export function Checkbox({ checked, defaultChecked = false, onChange, children, className }: CheckboxProps) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const reduce = useReducedMotion();
  const set = (v: boolean) => { setInner(v); onChange?.(v); };

  return (
    <motion.button
      type="button"
      role="checkbox"
      aria-checked={on}
      className={className}
      onClick={() => set(!on)}
      whileTap="press"
      style={{ display: "inline-flex", alignItems: "center", gap: 12, border: 0, background: "none", color: "inherit", font: "inherit", cursor: "pointer", padding: 0, textAlign: "left" }}
    >
      <motion.span
        variants={{ press: { scale: 0.86 } }}
        animate={{ background: on ? ACCENT : FILL3 }}
        transition={{ scale: SPRING.pop, background: { duration: reduce ? 0 : 0.18 } }}
        style={{ display: "grid", placeItems: "center", width: 24, height: 24, borderRadius: `min(8px, ${corner(8)})`, flexShrink: 0 }}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke={ON_ACCENT} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <motion.path
            d="m4.5 12.75 6 6 9-13.5"
            initial={false}
            animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
            transition={reduce ? { duration: 0 } : { pathLength: { type: "spring", stiffness: 420, damping: 30 }, opacity: { duration: 0.08 } }}
          />
        </svg>
      </motion.span>
      <span>{children}</span>
    </motion.button>
  );
}
