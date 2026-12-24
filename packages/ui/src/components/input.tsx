import type { InputHTMLAttributes, ReactNode } from "react";
import { forwardRef, useState } from "react";
import { corner, EDGE, FILL1, FILL3, NEGATIVE } from "./tokens";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Content inside the field, before the text: an icon or a prefix such as "https://". */
  before?: ReactNode;
  /** Content inside the field, after the text: a unit, a Kbd or a small button. */
  after?: ReactNode;
}

/** A plain text field with room for something at either end. Focus deepens the fill; aria-invalid tints it red. Takes every native input prop, and className and style go to the outer box. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ before, after, className, style, onFocus, onBlur, disabled, ...rest }, ref) {
  const [on, setOn] = useState(false);
  const bad = rest["aria-invalid"] === true || rest["aria-invalid"] === "true";
  const slot = { display: "inline-flex", alignItems: "center", flexShrink: 0, opacity: 0.65, fontSize: 14 } as const;
  return (
    <div
      className={className}
      style={{
        display: "flex", alignItems: "center", gap: 8, width: "100%", height: 40, padding: "0 12px", borderRadius: corner(12), boxSizing: "border-box",
        background: bad ? `color-mix(in srgb, ${NEGATIVE} ${on ? 20 : 12}%, transparent)` : on ? FILL3 : FILL1, boxShadow: EDGE, opacity: disabled ? 0.5 : 1, transition: "background .18s", ...style,
      }}
    >
      {before && <span style={slot}>{before}</span>}
      <input
        ref={ref}
        disabled={disabled}
        {...rest}
        onFocus={(e) => { setOn(true); onFocus?.(e); }}
        onBlur={(e) => { setOn(false); onBlur?.(e); }}
        style={{ flex: 1, minWidth: 0, width: "100%", height: "100%", padding: 0, border: 0, outline: "none", background: "transparent", color: "inherit", font: "inherit", fontSize: 15 }}
      />
      {after && <span style={slot}>{after}</span>}
    </div>
  );
});
