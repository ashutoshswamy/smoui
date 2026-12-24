import type { ReactNode } from "react";
import { forwardRef, useState } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { corner, EDGE, FILL1, FILL2, INVERSE, ON_INVERSE, SPRING } from "./tokens";

export interface ToggleButtonProps extends Omit<HTMLMotionProps<"button">, "children" | "onChange"> {
  /** An icon or a short word. Give icon-only buttons an aria-label. */
  children: ReactNode;
  pressed?: boolean;
  defaultPressed?: boolean;
  onChange?: (pressed: boolean) => void;
}

/** A button that stays down: bold, mute, pin. Reports aria-pressed and fills in when it is on. */
export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(function ToggleButton({ children, pressed, defaultPressed = false, onChange, onClick, disabled, style, ...rest }, ref) {
  const [inner, setInner] = useState(defaultPressed);
  const [hot, setHot] = useState(false);
  const on = pressed ?? inner;
  const reduce = useReducedMotion();
  return (
    <motion.button
      {...rest}
      ref={ref}
      type="button"
      aria-pressed={on}
      disabled={disabled}
      onClick={(e) => { onClick?.(e); if (e.defaultPrevented) return; setInner(!on); onChange?.(!on); }}
      onHoverStart={() => setHot(true)}
      onHoverEnd={() => setHot(false)}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) setHot(true); rest.onFocus?.(e); }}
      onBlur={(e) => { setHot(false); rest.onBlur?.(e); }}
      whileTap={reduce || disabled ? undefined : { scale: 0.92 }}
      transition={SPRING.pop}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, minWidth: 40, height: 40, padding: "0 11px", border: 0, outline: "none", borderRadius: corner(12), font: "inherit", fontSize: 14, fontWeight: 600, whiteSpace: "nowrap",
        cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.45 : on && hot ? 0.85 : 1, background: on ? INVERSE : hot ? FILL2 : FILL1, boxShadow: EDGE, color: on ? ON_INVERSE : "inherit", ...style,
      }}
    >
      {children}
    </motion.button>
  );
});
