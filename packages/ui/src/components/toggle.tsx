import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, FILL3, ON_ACCENT } from "./tokens";

export interface ToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Accessible name. */
  label: string;
  className?: string;
}

/** Spring switch. The knob stretches while pressed. Controlled or uncontrolled. */
export function Toggle({ checked, defaultChecked = false, onChange, label, className }: ToggleProps) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const reduce = useReducedMotion();
  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      className={className}
      whileTap="press"
      onClick={() => {
        setInner(!on);
        onChange?.(!on);
      }}
      style={{
        width: 52,
        height: 30,
        padding: 3,
        borderRadius: 999,
        border: 0,
        cursor: "pointer",
        display: "flex",
        justifyContent: on ? "flex-end" : "flex-start",
        background: on ? ACCENT : FILL3,
        transition: "background .2s",
      }}
    >
      <motion.span
        layout={!reduce}
        variants={{ press: { width: 32 } }}
        transition={{ type: "spring", stiffness: 520, damping: 30 }}
        style={{ width: 24, height: 24, borderRadius: 999, background: on ? ON_ACCENT : "var(--smoui-knob, Canvas)" }}
      />
    </motion.button>
  );
}
