import type { InputHTMLAttributes, ReactNode } from "react";
import { forwardRef, useState } from "react";
import { corner, EDGE, FILL1, FILL2, FILL3, NEGATIVE } from "./tokens";

export interface FileInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue"> {
  /** Text on the button. */
  buttonLabel?: ReactNode;
  /** Shown until something is chosen. */
  placeholder?: string;
}

/** The browser's file picker in the same shape as the other fields. You can also drop a file on it. For previews and progress, use FileDrop. */
export const FileInput = forwardRef<HTMLInputElement, FileInputProps>(function FileInput({ buttonLabel = "Choose file", placeholder = "No file chosen", className, style, onChange, onFocus, onBlur, disabled, ...rest }, ref) {
  const [names, setNames] = useState<string[]>([]);
  const [on, setOn] = useState(false);
  const bad = rest["aria-invalid"] === true || rest["aria-invalid"] === "true";
  return (
    <div
      className={className}
      style={{
        position: "relative", display: "flex", alignItems: "center", gap: 10, width: "100%", height: 40, padding: "0 12px 0 5px", boxSizing: "border-box", borderRadius: corner(12), overflow: "hidden",
        background: bad ? `color-mix(in srgb, ${NEGATIVE} ${on ? 20 : 12}%, transparent)` : on ? FILL3 : FILL1, boxShadow: EDGE, opacity: disabled ? 0.5 : 1, transition: "background .18s", ...style,
      }}
    >
      <span aria-hidden style={{ display: "inline-flex", alignItems: "center", flexShrink: 0, height: 30, padding: "0 12px", borderRadius: corner(8), background: FILL2, fontSize: 13, fontWeight: 600 }}>{buttonLabel}</span>
      <span aria-hidden style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 14, opacity: names.length ? 1 : 0.65 }}>{names.length > 1 ? `${names.length} files` : names[0] ?? placeholder}</span>
      <input
        ref={ref} type="file" disabled={disabled} {...rest}
        onChange={(e) => { setNames([...(e.target.files ?? [])].map((f) => f.name)); onChange?.(e); }}
        onFocus={(e) => { setOn(true); onFocus?.(e); }}
        onBlur={(e) => { setOn(false); onBlur?.(e); }}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, fontSize: 0, cursor: disabled ? "default" : "pointer" }}
      />
    </div>
  );
});
