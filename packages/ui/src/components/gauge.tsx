import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { ACCENT, FILL3, INVERSE } from "./tokens";

export interface GaugeProps {
  value: number;
  min?: number;
  max?: number;
  /** Caption under the number. */
  label?: string;
  suffix?: string;
  size?: number;
  className?: string;
}

/** Half-circle gauge. The arc fills on an overdamped spring, a dot rides its end and the number counts with it. */
export function Gauge({ value, min = 0, max = 100, label, suffix = "", size = 220, className }: GaugeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const t = useMotionValue(0);
  const sw = 16, r = size / 2 - sw, cx = size / 2, cy = size / 2;
  const frac = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const dx = useTransform(t, (v) => cx - r * Math.cos(Math.PI * v));
  const dy = useTransform(t, (v) => cy - r * Math.sin(Math.PI * v));
  const num = useTransform(t, (v) => Math.round(min + v * (max - min)).toLocaleString() + suffix);
  const arc = `M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy}`;

  useEffect(() => {
    if (!inView) return;
    if (reduce) return void t.set(frac);
    const c = animate(t, frac, { type: "spring", stiffness: 40, damping: 12 * 1.0 + 6, restDelta: 0.0005 });
    return () => c.stop();
  }, [inView, frac, reduce, t]);

  return (
    <div ref={ref} className={className} role="meter" aria-label={label ?? "Gauge"} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} style={{ position: "relative", width: size, height: size / 2 + sw + 28, color: ACCENT }}>
      <svg width={size} height={size / 2 + sw} style={{ overflow: "visible", display: "block" }} aria-hidden>
        <path d={arc} fill="none" stroke={FILL3} strokeWidth={sw} strokeLinecap="round" />
        <motion.path d={arc} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" style={{ pathLength: t }} />
        <motion.circle r={sw / 2 + 3} fill={INVERSE} style={{ cx: dx, cy: dy }} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 20, textAlign: "center", color: "inherit" }}>
        <motion.div style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums", color: "var(--smoui-ink, CanvasText)" }}>{num}</motion.div>
        {label && <div style={{ fontSize: 13, opacity: 0.6, color: "var(--smoui-ink, CanvasText)" }}>{label}</div>}
      </div>
      <span aria-hidden style={{ position: "absolute", left: sw / 2, bottom: 0, fontSize: 12, opacity: 0.5, color: "var(--smoui-ink, CanvasText)" }}>{min}</span>
      <span aria-hidden style={{ position: "absolute", right: sw / 2, bottom: 0, fontSize: 12, opacity: 0.5, color: "var(--smoui-ink, CanvasText)" }}>{max}</span>
    </div>
  );
}
