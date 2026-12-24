import type { InputHTMLAttributes, ReactNode } from "react";
import { forwardRef, useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL1, FILL2, SPRING } from "./tokens";

export interface FloatingInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  /** Error message. Shown below the field; the field shakes when it appears. */
  error?: string;
  hint?: string;
  /** Content at the right edge, inside the field. */
  trailing?: ReactNode;
  /** Class on the outer wrapper. */
  className?: string;
}

/** Field whose label floats up on a spring. A real <label>, native input props, ref forwarded. */
export const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(function FloatingInput(
  { label, error, hint, trailing, className, id, onFocus, onBlur, onChange, value, defaultValue, ...rest },
  ref,
) {
  const auto = useId();
  const fid = id ?? auto;
  const [focused, setFocused] = useState(false);
  const [filled, setFilled] = useState(String(value ?? defaultValue ?? "").length > 0);
  const up = focused || (value !== undefined ? String(value).length > 0 : filled);
  const reduce = useReducedMotion();
  const shake = useAnimationControls();

  useEffect(() => {
    if (error && !reduce) shake.start({ x: [0, -6, 5, -3, 0], transition: { duration: 0.35 } });
  }, [error, reduce, shake]);

  return (
    <div className={className} style={{ display: "grid", gap: 6, minWidth: 220 }}>
      <motion.div animate={shake} style={{ position: "relative", height: 56, borderRadius: corner(14), background: FILL1, boxShadow: EDGE }}>
        <motion.span
          aria-hidden
          initial={false}
          animate={{ opacity: focused ? 1 : 0 }}
          transition={{ duration: 0.18 }}
          style={{ position: "absolute", inset: 0, borderRadius: corner(14), background: FILL2, pointerEvents: "none" }}
        />
        <motion.label
          htmlFor={fid}
          initial={false}
          animate={{ y: up ? -11 : 0, scale: up ? 0.78 : 1, opacity: up ? 0.65 : 0.55 }}
          transition={reduce ? { duration: 0 } : { default: SPRING.settle, opacity: { duration: 0.15 } }}
          style={{
            position: "absolute", left: 16, top: 18, fontSize: 15, lineHeight: "20px", transformOrigin: "0 50%",
            pointerEvents: "none", whiteSpace: "nowrap",
          }}
        >
          {label}
        </motion.label>
        <input
          ref={ref}
          id={fid}
          value={value}
          defaultValue={defaultValue}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${fid}-msg` : undefined}
          onFocus={(e) => { setFocused(true); onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); onBlur?.(e); }}
          onChange={(e) => { setFilled(e.target.value.length > 0); onChange?.(e); }}
          {...rest}
          style={{
            position: "absolute", inset: 0, width: "100%", padding: `22px ${trailing ? 72 : 16}px 0 16px`, border: 0, outline: "none",
            background: "transparent", color: "inherit", font: "inherit", fontSize: 15, borderRadius: corner(14),
          }}
        />
        {trailing && <div style={{ position: "absolute", right: 8, top: 0, bottom: 0, display: "flex", alignItems: "center" }}>{trailing}</div>}
      </motion.div>
      <AnimatePresence initial={false} mode="wait">
        {(error || hint) && (
          <motion.p
            key={error ? "e" : "h"}
            id={`${fid}-msg`}
            role={error ? "alert" : undefined}
            initial={reduce ? false : { opacity: 0, y: -6, filter: "blur(3px)" }}
            animate={{ opacity: error ? 1 : 0.6, y: 0, filter: "blur(0px)" }}
            exit={reduce ? undefined : { opacity: 0, y: -4, filter: "blur(3px)" }}
            transition={FADE_BLUR}
            style={{ margin: 0, paddingLeft: 4, fontSize: 13 }}
          >
            {error ?? hint}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});
