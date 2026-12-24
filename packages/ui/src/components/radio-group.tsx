import type { ReactNode } from "react";
import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, FILL1, FILL3, ON_ACCENT, SPRING } from "./tokens";

export interface RadioGroupOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  options: RadioGroupOption[];
  /** Accessible name of the group. */
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Form field name. */
  name?: string;
  className?: string;
}

/** Plain radio buttons, built on native inputs so arrow keys and form submission work. The dot pops in on a spring. */
export function RadioGroup({ options, label, value, defaultValue, onChange, name, className }: RadioGroupProps) {
  const auto = useId();
  const [inner, setInner] = useState(defaultValue);
  const [focus, setFocus] = useState<string>();
  const cur = value ?? inner;
  const reduce = useReducedMotion();
  return (
    <div role="radiogroup" aria-label={label} className={className} style={{ display: "grid", gap: 2 }}>
      {options.map((o) => {
        const on = o.value === cur;
        return (
          <label key={o.value} style={{ position: "relative", display: "flex", gap: 12, padding: "9px 12px", borderRadius: corner(12), background: focus === o.value ? FILL1 : "transparent", opacity: o.disabled ? 0.45 : 1, cursor: o.disabled ? "default" : "pointer", transition: "background .15s" }}>
            <input
              type="radio" name={name ?? auto} value={o.value} checked={on} disabled={o.disabled}
              onChange={() => { setInner(o.value); onChange?.(o.value); }}
              onFocus={(e) => { if (e.target.matches(":focus-visible")) setFocus(o.value); }}
              onBlur={() => setFocus(undefined)}
              style={{ position: "absolute", opacity: 0, width: 20, height: 20, margin: 0, cursor: "inherit" }}
            />
            <span aria-hidden style={{ display: "grid", placeItems: "center", flexShrink: 0, width: 20, height: 20, borderRadius: 999, background: on ? ACCENT : FILL3, transition: "background .18s" }}>
              <motion.span initial={false} animate={{ scale: on ? 1 : 0 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ width: 8, height: 8, borderRadius: 999, background: ON_ACCENT }} />
            </span>
            <span style={{ display: "grid", gap: 2, fontSize: 14, lineHeight: "20px" }}>
              <span style={{ fontWeight: 500 }}>{o.label}</span>
              {o.description && <span style={{ fontSize: 13, opacity: 0.7 }}>{o.description}</span>}
            </span>
          </label>
        );
      })}
    </div>
  );
}
