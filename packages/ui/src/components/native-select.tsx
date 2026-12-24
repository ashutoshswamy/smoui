import type { SelectHTMLAttributes } from "react";
import { forwardRef, useState } from "react";
import { corner, EDGE, FILL1, FILL3, NEGATIVE } from "./tokens";
import { Icon } from "./icon";

export type NativeSelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "multiple" | "size">;

/** The browser's own select, styled to match the other fields. Phones open their system picker. Pass option elements as children. */
export const NativeSelect = forwardRef<HTMLSelectElement, NativeSelectProps>(function NativeSelect({ className, style, onFocus, onBlur, children, ...rest }, ref) {
  const [on, setOn] = useState(false);
  const bad = rest["aria-invalid"] === true || rest["aria-invalid"] === "true";
  return (
    <div className={className} style={{ position: "relative", width: "100%", height: 40, borderRadius: corner(12), background: bad ? `color-mix(in srgb, ${NEGATIVE} ${on ? 20 : 12}%, transparent)` : on ? FILL3 : FILL1, boxShadow: EDGE, opacity: rest.disabled ? 0.5 : 1, transition: "background .18s", ...style }}>
      <select
        ref={ref}
        {...rest}
        onFocus={(e) => { setOn(true); onFocus?.(e); }}
        onBlur={(e) => { setOn(false); onBlur?.(e); }}
        style={{ appearance: "none", WebkitAppearance: "none", width: "100%", height: "100%", padding: "0 38px 0 12px", border: 0, outline: "none", borderRadius: corner(12), background: "transparent", color: "inherit", font: "inherit", fontSize: 15, cursor: rest.disabled ? "default" : "pointer" }}
      >
        {children}
      </select>
      <span aria-hidden style={{ position: "absolute", right: 12, top: 0, bottom: 0, display: "grid", placeItems: "center", opacity: 0.6, pointerEvents: "none" }}><Icon name="chevronDown" size={16} strokeWidth={2} /></span>
    </div>
  );
});
