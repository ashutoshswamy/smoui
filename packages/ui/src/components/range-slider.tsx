import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, FILL3, INVERSE, ON_INVERSE, SPRING } from "./tokens";

export interface RangeSliderProps {
  value?: [number, number];
  defaultValue?: [number, number];
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: [number, number]) => void;
  /** Text for the value bubble. Defaults to the number. */
  format?: (value: number) => string;
  /** Accessible name prefix: "<label> minimum" and "<label> maximum". */
  label: string;
  className?: string;
}

const T = 24;

/** Two-thumb range. The thumbs are solid ink so they read on any surface, cannot cross, grow while held and lift a value bubble. The two values sit under the track. Arrow keys, Home and End work. */
// ponytail: React state per step is fine for two thumbs; move to motion values if you put hundreds on a page.
export function RangeSlider({ value, defaultValue = [25, 75], min = 0, max = 100, step = 1, onChange, format = (v: number) => String(v), label, className }: RangeSliderProps) {
  const [inner, setInner] = useState<[number, number]>(defaultValue);
  const [lo, hi] = value ?? inner;
  const [held, setHeld] = useState<0 | 1 | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const set = (i: 0 | 1, raw: number) => {
    const snapped = Math.round((raw - min) / step) * step + min;
    const v = Math.min(max, Math.max(min, snapped));
    const next: [number, number] = i === 0 ? [Math.min(v, hi), hi] : [lo, Math.max(v, lo)];
    if (next[0] === lo && next[1] === hi) return;
    setInner(next);
    onChange?.(next);
  };
  const at = (cx: number) => {
    const b = track.current!.getBoundingClientRect();
    return min + ((cx - b.left - T / 2) / (b.width - T)) * (max - min);
  };
  const pct = (v: number) => (v - min) / (max - min);

  const thumb = (i: 0 | 1, v: number) => (
    <motion.div
      role="slider"
      tabIndex={0}
      aria-label={`${label} ${i === 0 ? "minimum" : "maximum"}`}
      aria-valuemin={i === 0 ? min : lo}
      aria-valuemax={i === 0 ? hi : max}
      aria-valuenow={v}
      aria-valuetext={format(v)}
      animate={{ scale: held === i ? 1.25 : 1 }}
      transition={SPRING.pop}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setHeld(i); }}
      onPointerMove={(e) => held === i && set(i, at(e.clientX))}
      onPointerUp={() => setHeld(null)}
      onPointerCancel={() => setHeld(null)}
      onKeyDown={(e) => {
        const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? step : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -step : 0;
        if (d) { e.preventDefault(); set(i, v + d); }
        if (e.key === "Home") { e.preventDefault(); set(i, min); }
        if (e.key === "End") { e.preventDefault(); set(i, max); }
      }}
      style={{ position: "absolute", top: 0, left: `calc(${pct(v)} * (100% - ${T}px))`, width: T, height: T, borderRadius: 999, background: INVERSE, color: ON_INVERSE, cursor: "grab", touchAction: "none", zIndex: held === i ? 2 : 1 }}
    >
      <AnimatePresence>
        {held === i && (
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 6, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 6, scale: 0.8 }}
            transition={SPRING.fade}
            style={{ position: "absolute", bottom: T + 6, left: "50%", x: "-50%", padding: "4px 8px", borderRadius: corner(8), background: INVERSE, color: ON_INVERSE, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums", pointerEvents: "none" }}
          >
            {format(v)}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );

  return (
    <div className={className} style={{ padding: "6px 0" }}>
      <div ref={track} style={{ position: "relative", height: T }}>
        <div aria-hidden style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 8, marginTop: -4, borderRadius: 999, background: FILL3 }} />
        <div aria-hidden style={{ position: "absolute", top: "50%", height: 8, marginTop: -4, borderRadius: 999, background: ACCENT, left: `calc(${pct(lo)} * (100% - ${T}px) + ${T / 2}px)`, right: `calc((1 - ${pct(hi)}) * (100% - ${T}px) + ${T / 2}px)` }} />
        {thumb(0, lo)}
        {thumb(1, hi)}
      </div>
      <div aria-hidden style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 13, fontWeight: 600, fontVariantNumeric: "tabular-nums", opacity: 0.7 }}>
        <span>{format(lo)}</span>
        <span>{format(hi)}</span>
      </div>
    </div>
  );
}
