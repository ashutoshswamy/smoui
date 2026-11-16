import { useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ACCENT, FILL2, FILL3, SPRING } from "./tokens";

export interface KnobProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  /** Text for the readout. Defaults to the number. */
  format?: (value: number) => string;
  /** Accessible name. */
  label: string;
  /** Diameter in px. */
  size?: number;
  className?: string;
}

const SWEEP = 270; // degrees, with the gap at the bottom
const HALF = SWEEP / 2;

/** Rotary dial. Drag around it (the needle follows on a weighted spring), feel a small click at each step, or use the keyboard: arrows, Page Up and Page Down, Home and End. The 90 degree gap at the bottom is a hard stop, not a wrap. */
export function Knob({ value, defaultValue = 40, min = 0, max = 100, step = 1, onChange, format = (v: number) => String(v), label, size = 140, className }: KnobProps) {
  const [inner, setInner] = useState(defaultValue);
  const v = value ?? inner;
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const click = useMotionValue(1);
  const target = useMotionValue(((v - min) / (max - min)) * SWEEP - HALF);
  const sp = useSpring(target, reduce ? { duration: 0 } : { stiffness: 420, damping: 32 });
  const [held, setHeld] = useState(false);
  const R = size / 2 - 14, C = 2 * Math.PI * R;
  const dash = useTransform(sp, (a) => `${Math.max(0.01, ((a + HALF) / SWEEP) * (SWEEP / 360) * C)} ${C}`);

  const set = (raw: number) => {
    const snapped = Math.round((raw - min) / step) * step + min;
    const n = Math.min(max, Math.max(min, snapped));
    if (n === v) return;
    setInner(n);
    target.set(((n - min) / (max - min)) * SWEEP - HALF);
    if (!reduce) animate(click, [1, 0.985, 1], { duration: 0.18 });
    onChange?.(n);
  };
  const aim = (e: React.PointerEvent) => {
    const b = box.current!.getBoundingClientRect();
    let theta = (Math.atan2(e.clientX - (b.left + b.width / 2), -(e.clientY - (b.top + b.height / 2))) * 180) / Math.PI; // 0 = up, clockwise
    // In the dead zone at the bottom, stay at whichever end we are nearer to instead of jumping across.
    if (Math.abs(theta) > HALF) theta = (v - min) / (max - min) > 0.5 ? HALF : -HALF;
    set(min + ((theta + HALF) / SWEEP) * (max - min));
  };

  const ticks = Array.from({ length: 11 }, (_, i) => -HALF + (i / 10) * SWEEP);
  return (
    <div className={className} style={{ display: "inline-grid", justifyItems: "center", gap: 10 }}>
      <motion.div
        ref={box}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={v}
        aria-valuetext={format(v)}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setHeld(true); aim(e); }}
        onPointerMove={(e) => held && aim(e)}
        onPointerUp={() => setHeld(false)}
        onPointerCancel={() => setHeld(false)}
        onKeyDown={(e) => {
          const big = (max - min) / 10;
          const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? step : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -step : e.key === "PageUp" ? big : e.key === "PageDown" ? -big : 0;
          if (d) { e.preventDefault(); set(v + d); }
          if (e.key === "Home") { e.preventDefault(); set(min); }
          if (e.key === "End") { e.preventDefault(); set(max); }
        }}
        style={{ position: "relative", width: size, height: size, scale: click, touchAction: "none", cursor: held ? "grabbing" : "grab", outline: "none", borderRadius: 999 }}
      >
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} fill="none" strokeLinecap="round" aria-hidden style={{ position: "absolute", inset: 0, transform: `rotate(${90 + (360 - SWEEP) / 2}deg)` }}>
          <circle cx={size / 2} cy={size / 2} r={R} stroke={FILL3} strokeWidth="6" strokeDasharray={`${(SWEEP / 360) * C} ${C}`} />
          <motion.circle cx={size / 2} cy={size / 2} r={R} stroke={ACCENT} strokeWidth="6" strokeDasharray={dash} />
        </svg>
        {ticks.map((a, i) => <span key={i} aria-hidden style={{ position: "absolute", left: "50%", top: "50%", width: 2, height: i % 5 === 0 ? 8 : 5, marginLeft: -1, marginTop: -(size / 2 - 2), background: "currentColor", opacity: 0.25, borderRadius: 2, transformOrigin: `50% ${size / 2 - 2}px`, transform: `rotate(${a}deg)` }} />)}
        <div aria-hidden style={{ position: "absolute", inset: 26, borderRadius: 999, background: FILL2 }} />
        <motion.div aria-hidden style={{ position: "absolute", inset: 26, rotate: sp }}>
          <span style={{ position: "absolute", left: "50%", top: 8, width: 6, height: 6, marginLeft: -3, borderRadius: 999, background: ACCENT }} />
        </motion.div>
        <span aria-hidden style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: size * 0.17, fontWeight: 600, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>{format(v)}</span>
      </motion.div>
      <span style={{ fontSize: 13, opacity: 0.65 }}>{label}</span>
    </div>
  );
}
