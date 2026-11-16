import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { ACCENT, FILL3, SPRING } from "./tokens";
import { clamp } from "./player";

export interface NotchDialProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  /** Ring above the dial that fills from zero in either direction. Default true. */
  showRing?: boolean;
  label?: string;
  /** Text for the readout. Default signed ("+3", "0", "-5"). */
  format?: (value: number) => string;
  className?: string;
}

const PITCH = 14; // px between notches
const signed = (v: number) => (v > 0 ? `+${v}` : String(v));

/** A ticker you drag sideways. Notches slide under a fixed centre mark, the one under it turns accent and tall, the ones beyond shrink and fade, and it snaps to the nearest step when you let go. A ring above fills from the middle in either direction. Arrow keys step, Shift jumps 5, Home and End go to the ends. */
export function NotchDial({ value, defaultValue, min = -20, max = 20, step = 1, onChange, showRing = true, label = "Value", format = signed, className }: NotchDialProps) {
  const count = Math.floor((max - min) / step) + 1;
  const start = clamp(value ?? defaultValue ?? (min + max) / 2, min, max);
  const idx = (v: number) => clamp(Math.round((v - min) / step), 0, count - 1);
  const [cur, setCur] = useState(start);
  const val = value ?? cur;
  const reduce = useReducedMotion();
  const target = useMotionValue(idx(start)); // fractional notch under the centre while dragging
  const pos = useSpring(target, reduce ? { duration: 0 } : { stiffness: 300, damping: 30, mass: 0.5 });
  const drag = useRef<{ x: number; at: number; id: number } | null>(null);
  const [held, setHeld] = useState(false);

  const emit = (i: number) => { const v = +(min + i * step).toFixed(6); if (v !== val) { setCur(v); onChange?.(v); } };
  useEffect(() => { if (!drag.current) target.set(idx(val)); }, [val]); // eslint-disable-line react-hooks/exhaustive-deps

  const x = useTransform(pos, (p) => -p * PITCH);
  const half = Math.max(Math.abs(min), Math.abs(max)) || 1;
  const frac = clamp(val / half, -1, 1);
  const go = (i: number) => { const c = clamp(i, 0, count - 1); target.set(c); emit(c); };

  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: "100%", maxWidth: 440 }}>
      {showRing && (
        <div aria-hidden style={{ position: "relative", width: 76, height: 76 }}>
          <svg viewBox="0 0 100 100" width="76" height="76" style={{ position: "absolute", inset: 0 }}>
            <circle cx="50" cy="50" r="46" fill={FILL3} opacity="0.5" />
            <Arc dir={1} frac={frac} /><Arc dir={-1} frac={frac} />
          </svg>
          <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 20, fontWeight: 700, fontVariantNumeric: "tabular-nums", color: val === 0 ? "inherit" : ACCENT }}>{format(val)}</span>
        </div>
      )}
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={val}
        aria-valuetext={format(val)}
        onPointerDown={(e) => { if (e.button !== 0) return; e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, at: target.get(), id: e.pointerId }; setHeld(true); }}
        onPointerMove={(e) => { const d = drag.current; if (!d || d.id !== e.pointerId) return; const f = clamp(d.at - (e.clientX - d.x) / PITCH, 0, count - 1); target.set(f); emit(Math.round(f)); }}
        onPointerUp={() => { drag.current = null; setHeld(false); const i = Math.round(target.get()); target.set(i); emit(i); }}
        onPointerCancel={() => { drag.current = null; setHeld(false); target.set(idx(val)); }}
        onKeyDown={(e) => {
          const big = e.shiftKey ? 5 : 1, i = idx(val);
          const to = e.key === "ArrowRight" || e.key === "ArrowUp" ? i + big : e.key === "ArrowLeft" || e.key === "ArrowDown" ? i - big : e.key === "Home" ? 0 : e.key === "End" ? count - 1 : null;
          if (to === null) return;
          e.preventDefault(); go(to);
        }}
        style={{ position: "relative", width: "100%", height: 56, overflow: "hidden", cursor: held ? "grabbing" : "grab", touchAction: "pan-y", userSelect: "none", outline: "none", maskImage: "linear-gradient(to right, transparent, black 22%, black 78%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 22%, black 78%, transparent)" }}
      >
        <motion.ul style={{ position: "absolute", left: "50%", top: 0, bottom: 0, margin: 0, padding: 0, listStyle: "none", x }}>
          {Array.from({ length: count }, (_, i) => <Notch key={i} i={i} pos={pos} />)}
        </motion.ul>
      </div>
    </div>
  );
}

function Arc({ dir, frac }: { dir: 1 | -1; frac: number }) {
  const on = dir * frac > 0 ? Math.abs(frac) : 0;
  return <circle cx="50" cy="50" r="46" fill="none" stroke={ACCENT} strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray={`${on} ${1 - on}`} style={{ transform: dir === 1 ? "rotate(-90deg)" : "scaleX(-1) rotate(-90deg)", transformBox: "fill-box", transformOrigin: "50% 50%", transition: "stroke-dasharray .2s" }} />;
}

function Notch({ i, pos }: { i: number; pos: MotionValue<number> }) {
  const d = useTransform(pos, (p) => Math.abs(i - p));
  const scaleY = useTransform(d, [0, 1, 3], [1, 0.6, 0.35]);
  const opacity = useTransform(d, [0, 1, 4], [1, 0.6, 0.3]);
  const bg = useTransform(d, (v) => (v < 0.5 ? ACCENT : "currentColor"));
  return (
    <motion.li aria-hidden style={{ position: "absolute", top: 8, left: i * PITCH - 1.5, width: 3, height: 40, borderRadius: 2, backgroundColor: bg, scaleY, opacity, transformOrigin: "50% 100%", translateY: 0 }} />
  );
}
