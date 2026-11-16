import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { FILL3, INVERSE, NEGATIVE, ON_INVERSE, SPRING } from "./tokens";

/** Shared bits for the agent components. Internal: not exported from the package. */
export const mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export function Btn({ children, onClick, variant = "soft", disabled, label }: { children: ReactNode; onClick?: () => void; variant?: "solid" | "soft" | "danger"; disabled?: boolean; label?: string }) {
  const reduce = useReducedMotion();
  const solid = variant === "solid";
  return (
    <motion.button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      whileTap={reduce || disabled ? undefined : { scale: 0.96 }}
      transition={SPRING.pop}
      style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, minHeight: 36, padding: "0 14px", border: 0, borderRadius: 12, background: solid ? INVERSE : FILL3, color: solid ? ON_INVERSE : variant === "danger" ? NEGATIVE : "inherit", font: "inherit", fontSize: 14, fontWeight: 600, whiteSpace: "nowrap", cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.45 : 1 }}
    >{children}</motion.button>
  );
}

export const clock = (ms: number) => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
