import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

export interface CounterProps {
  to: number;
  /** Rough seconds to settle. */
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Equal-width digits, so centered numbers do not jitter while counting. Turn off for big left-aligned figures. */
  tabular?: boolean;
  className?: string;
}

/** Counts on an overdamped spring when scrolled into view, and again from where it stands whenever `to` changes. No overshoot. */
export function Counter({ to, duration = 1.5, decimals = 0, prefix = "", suffix = "", tabular = true, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const cur = useRef(0);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const show = (v: number) => {
      cur.current = v;
      el.textContent = prefix + v.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
    };
    if (reduce) return void show(to);
    const w = 7.45 / duration; // natural frequency; damping ratio 1.2 puts the slow pole at ~4/duration
    const controls = animate(cur.current, to, {
      type: "spring",
      stiffness: w * w,
      damping: 2.4 * w,
      restDelta: 0.5 / 10 ** decimals,
      onUpdate: show,
    });
    return () => controls.stop();
  }, [inView, to, duration, reduce, decimals, prefix, suffix]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: tabular ? "tabular-nums" : "normal" }}>
      {prefix}0{suffix}
    </span>
  );
}
