import type { CSSProperties, ReactNode, Ref } from "react";
import { forwardRef } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { corner, EDGE, FILL2, INVERSE, LIFT, ON_INVERSE, SPRING } from "./tokens";
import { Spinner } from "./spinner";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  /** sm is 32px tall, md 40px, lg 48px. "icon" is a 40px square: give it an aria-label. */
  size?: "sm" | "md" | "lg" | "icon";
  /** Shows a spinner in place of the label, keeps the width and blocks presses. */
  loading?: boolean;
  /** Renders a link that looks like the button. */
  href?: string;
}

const TONE = {
  primary: { background: INVERSE, color: ON_INVERSE, boxShadow: LIFT },
  secondary: { background: FILL2, color: "inherit", boxShadow: EDGE },
  ghost: { background: "transparent", color: "inherit" },
  danger: { background: "var(--smoui-danger-strong, #c9363b)", color: "#fff", boxShadow: LIFT },
} as const;
const SIZE = {
  sm: { height: 32, padding: "0 12px", fontSize: 13, borderRadius: corner(10) },
  md: { height: 40, padding: "0 16px", fontSize: 14, borderRadius: corner(12) },
  lg: { height: 48, padding: "0 22px", fontSize: 15, borderRadius: corner(14) },
  icon: { height: 40, width: 40, padding: 0, fontSize: 14, borderRadius: corner(12) },
} as const;
const BODY = { rest: { scale: 1 }, hover: { scale: 1 }, press: { scale: 0.96 } };
const VEIL = { rest: { opacity: 0 }, hover: { opacity: 0.1 }, press: { opacity: 0.18 } };

/** The everyday button. Hover and keyboard focus deepen the fill, a press sinks on a spring, and loading swaps the label for a spinner without changing the width. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { children, variant = "primary", size = "md", loading = false, disabled, href, type = "button", style, ...rest },
  ref,
) {
  const reduce = useReducedMotion();
  const off = disabled || loading;
  const shared = {
    initial: false,
    animate: "rest",
    whileHover: off ? undefined : "hover",
    whileFocus: off ? undefined : "hover",
    whileTap: off ? undefined : "press",
    variants: reduce ? undefined : BODY,
    transition: SPRING.pop,
    "aria-busy": loading || undefined,
    style: {
      position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: 0, outline: "none", overflow: "hidden",
      fontFamily: "inherit", fontWeight: 600, lineHeight: 1, whiteSpace: "nowrap", textDecoration: "none", userSelect: "none",
      cursor: off ? "default" : "pointer", opacity: disabled ? 0.45 : 1, ...SIZE[size], ...TONE[variant], ...style,
    },
  } as const;
  const inside = (
    <>
      <motion.span aria-hidden variants={VEIL} transition={{ duration: 0.15 }} style={{ position: "absolute", inset: 0, background: "currentColor", pointerEvents: "none" }} />
      <span style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 8, opacity: loading ? 0 : 1 }}>{children}</span>
      {loading && <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", "--smoui-accent": "currentColor" } as CSSProperties}><Spinner size={18} /></span>}
    </>
  );
  if (href !== undefined) {
    return <motion.a {...shared} {...(rest as HTMLMotionProps<"a">)} ref={ref as unknown as Ref<HTMLAnchorElement>} onClick={off ? undefined : (rest.onClick as unknown as HTMLMotionProps<"a">["onClick"])} href={off ? undefined : href} aria-disabled={off || undefined}>{inside}</motion.a>;
  }
  return <motion.button {...shared} {...rest} ref={ref} type={type} disabled={off}>{inside}</motion.button>;
});
