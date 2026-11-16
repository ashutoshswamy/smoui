import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ICONS } from "./icons";
import { ACCENT, FILL3, SPRING } from "./tokens";
import { Swap } from "./swap";

export interface HalfStarRatingProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  count?: number;
  size?: number;
  label?: string;
  /** Show the number beside the stars, rolling as it changes. */
  showValue?: boolean;
  className?: string;
}

const STAR = ICONS.starSolid[0].d;

/** Half-star ratings. Point at the left half of a star for a half, the right for a whole. Stars preview as you move and ripple up to your choice when you press. Arrow keys step by a half. */
export function HalfStarRating({ value, defaultValue = 0, onChange, count = 5, size = 28, label = "Rating", showValue = false, className }: HalfStarRatingProps) {
  const [inner, setInner] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const [pop, setPop] = useState(0);
  const reduce = useReducedMotion();
  const current = Math.max(0, Math.min(count, value ?? inner));
  const shown = hover ?? current;
  const pick = (next: number) => { if (value === undefined) setInner(next); onChange?.(next); setPop((n) => n + 1); };
  const half = (e: React.PointerEvent | React.MouseEvent, i: number) => { const r = e.currentTarget.getBoundingClientRect(); return i + (e.clientX - r.left < r.width / 2 ? 0.5 : 1); };
  return (
    <div className={className} style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
      <div role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={count} aria-valuenow={current} aria-valuetext={`${current} out of ${count} stars`}
        onPointerLeave={() => setHover(null)}
        onKeyDown={(e) => {
          const next = e.key === "ArrowRight" || e.key === "ArrowUp" ? current + 0.5 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? current - 0.5 : e.key === "Home" ? 0 : e.key === "End" ? count : null;
          if (next !== null) { e.preventDefault(); pick(Math.max(0, Math.min(count, next))); }
        }}
        style={{ display: "inline-flex", gap: 4, cursor: "pointer", touchAction: "manipulation" }}>
        {Array.from({ length: count }, (_, i) => {
          const amount = Math.max(0, Math.min(1, shown - i));
          const lit = hover !== null && hover > i && hover <= i + 1;
          return (
            <motion.span key={`${i}-${pop}`} aria-hidden initial={pop && i < Math.ceil(current) && !reduce ? { scale: 1.4 } : false}
              animate={{ scale: lit && !reduce ? 1.14 : 1 }} transition={{ ...SPRING.pop, delay: pop && !reduce && hover === null ? i * 0.045 : 0 }}
              onPointerMove={(e) => setHover(half(e, i))} onClick={(e) => pick(half(e, i))}
              style={{ position: "relative", display: "block", width: size, height: size }}>
              <svg width={size} height={size} viewBox="0 0 24 24" fill={FILL3} style={{ position: "absolute", inset: 0 }}><path d={STAR} /></svg>
              <span style={{ position: "absolute", inset: 0, overflow: "hidden", clipPath: `inset(0 ${(1 - amount) * 100}% 0 0)`, transition: "clip-path .12s ease-out" }}>
                <svg width={size} height={size} viewBox="0 0 24 24" fill={ACCENT} style={{ display: "block" }}><path d={STAR} /></svg>
              </span>
            </motion.span>
          );
        })}
      </div>
      {showValue && <span aria-hidden style={{ fontSize: Math.max(14, size * 0.6), fontWeight: 600, fontVariantNumeric: "tabular-nums", minWidth: "2.2ch" }}><Swap k={shown}>{shown.toFixed(1)}</Swap></span>}
    </div>
  );
}
