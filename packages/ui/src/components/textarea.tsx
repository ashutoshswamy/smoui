import type { TextareaHTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useLayoutEffect, useRef, useState } from "react";
import { corner, EDGE, FILL1, FILL3, NEGATIVE } from "./tokens";

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "rows"> {
  /** Rows shown when empty. Default 3. */
  minRows?: number;
  /** Rows it grows to before it scrolls. Default 10. */
  maxRows?: number;
}

const LINE = 22, PAD = 10;

/** A multi-line field that grows with what you type, then scrolls once it reaches its limit. Takes every native textarea prop. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ minRows = 3, maxRows = 10, style, onFocus, onBlur, onChange, ...rest }, ref) {
  const el = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => el.current!, []);
  const [on, setOn] = useState(false);
  const bad = rest["aria-invalid"] === true || rest["aria-invalid"] === "true";
  const fit = useCallback(() => {
    const t = el.current;
    if (!t) return;
    t.style.height = "auto";
    t.style.height = `${Math.min(maxRows * LINE + PAD * 2, Math.max(minRows * LINE + PAD * 2, t.scrollHeight))}px`;
  }, [minRows, maxRows]);
  useLayoutEffect(fit, [fit, rest.value]);
  return (
    <textarea
      ref={el}
      rows={minRows}
      {...rest}
      onChange={(e) => { onChange?.(e); fit(); }}
      onFocus={(e) => { setOn(true); onFocus?.(e); }}
      onBlur={(e) => { setOn(false); onBlur?.(e); }}
      style={{
        display: "block", width: "100%", boxSizing: "border-box", padding: `${PAD}px 12px`, border: 0, outline: "none", borderRadius: corner(12), resize: "none", color: "inherit", font: "inherit", fontSize: 15, lineHeight: `${LINE}px`,
        background: bad ? `color-mix(in srgb, ${NEGATIVE} ${on ? 20 : 12}%, transparent)` : on ? FILL3 : FILL1, boxShadow: EDGE, opacity: rest.disabled ? 0.5 : 1, transition: "background .18s", ...style,
      }}
    />
  );
});
