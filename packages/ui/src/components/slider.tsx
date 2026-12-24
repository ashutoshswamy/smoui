import type { InputHTMLAttributes } from "react";
import { forwardRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, FILL3, INVERSE, LIFT, SPRING } from "./tokens";

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "size"> {
  /** Accessible name. Shown above the track unless hideLabel is set. */
  label: string;
  hideLabel?: boolean;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
  /** Text for the value. Default is the number. */
  format?: (value: number) => string;
}

const T = 20;

/** The everyday slider: a label, a value and a track. A native range input does the work, so keys, touch and forms behave as people expect. */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider({ label, hideLabel = false, value, defaultValue, min = 0, max = 100, onChange, format = String, disabled, className, style, ...rest }, ref) {
  const [inner, setInner] = useState(defaultValue ?? min);
  const [focus, setFocus] = useState(false);
  const [held, setHeld] = useState(false);
  const reduce = useReducedMotion();
  const v = value ?? inner;
  const at = `calc(${max > min ? Math.min(1, Math.max(0, (v - min) / (max - min))) : 0} * (100% - ${T}px)`;
  const bar = { position: "absolute", left: 0, top: "50%", height: 6, marginTop: -3, borderRadius: 999, pointerEvents: "none" } as const;
  return (
    <div className={className} style={{ display: "grid", gap: 6, width: "100%", opacity: disabled ? 0.5 : 1, ...style }}>
      {!hideLabel && (
        <div aria-hidden style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 14, lineHeight: 1.4 }}>
          <span style={{ fontWeight: 600 }}>{label}</span>
          <span style={{ opacity: 0.7, fontVariantNumeric: "tabular-nums" }}>{format(v)}</span>
        </div>
      )}
      <div style={{ position: "relative", height: 28 }}>
        <span aria-hidden style={{ ...bar, right: 0, background: FILL3 }} />
        <span aria-hidden style={{ ...bar, width: `${at} + ${T / 2}px)`, background: ACCENT }} />
        <motion.span aria-hidden initial={false} animate={{ scale: held ? 1.2 : focus ? 1.1 : 1 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ position: "absolute", left: `${at})`, top: (28 - T) / 2, width: T, height: T, borderRadius: 999, background: INVERSE, boxShadow: LIFT, pointerEvents: "none" }} />
        <input
          {...rest}
          ref={ref} type="range" aria-label={label} aria-valuetext={format(v)} min={min} max={max} value={v} disabled={disabled}
          onChange={(e) => { const n = e.target.valueAsNumber; setInner(n); onChange?.(n); }}
          onFocus={(e) => { setFocus(e.target.matches(":focus-visible")); rest.onFocus?.(e); }}
          onBlur={(e) => { setFocus(false); setHeld(false); rest.onBlur?.(e); }}
          onPointerDown={(e) => { setHeld(true); rest.onPointerDown?.(e); }}
          onPointerUp={(e) => { setHeld(false); rest.onPointerUp?.(e); }}
          onPointerCancel={(e) => { setHeld(false); rest.onPointerCancel?.(e); }}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", margin: 0, opacity: 0, cursor: disabled ? "default" : "pointer" }}
        />
      </div>
    </div>
  );
});
