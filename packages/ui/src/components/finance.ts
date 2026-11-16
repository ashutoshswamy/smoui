import { useEffect } from "react";
import { useReducedMotion, useSpring, useTransform } from "motion/react";

/** Currency string. `digits` forces the decimals; leave it out for the currency's own (JPY has none). Internal. */
export const money = (v: number, currency = "USD", digits?: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    ...(digits !== undefined && { minimumFractionDigits: digits, maximumFractionDigits: digits }),
  }).format(v);

/** Formatted text that eases to each new value on a spring. Render it as the child of a `motion.span`. Internal. */
export function useSpringText(value: number, fmt: (v: number) => string) {
  const reduce = useReducedMotion();
  const s = useSpring(value, reduce ? { duration: 0 } : { stiffness: 170, damping: 26, restDelta: 0.001 });
  useEffect(() => { s.set(value); }, [value, s]);
  return useTransform(s, fmt);
}
