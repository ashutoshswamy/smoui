import type { ReactNode } from "react";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, FILL1, FILL3, ON_ACCENT, SPRING } from "./tokens";
import { Icon } from "./icon";

export interface CheckboxGroupOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface CheckboxGroupProps {
  options: CheckboxGroupOption[];
  /** Accessible name of the group. */
  label: string;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  /** Form field name, sent once for each ticked option. */
  name?: string;
  className?: string;
}

/** Pick any number from a short list. Native checkboxes underneath, so Space and form submission work. */
export function CheckboxGroup({ options, label, value, defaultValue = [], onChange, name, className }: CheckboxGroupProps) {
  const [inner, setInner] = useState(defaultValue);
  const [focus, setFocus] = useState<string>();
  const cur = value ?? inner;
  const reduce = useReducedMotion();
  const flip = (v: string) => {
    const next = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v];
    setInner(next);
    onChange?.(next);
  };
  return (
    <div role="group" aria-label={label} className={className} style={{ display: "grid", gap: 2 }}>
      {options.map((o) => {
        const on = cur.includes(o.value);
        return (
          <label key={o.value} style={{ position: "relative", display: "flex", gap: 12, padding: "9px 12px", borderRadius: corner(12), background: focus === o.value ? FILL1 : "transparent", opacity: o.disabled ? 0.45 : 1, cursor: o.disabled ? "default" : "pointer", transition: "background .15s" }}>
            <input
              type="checkbox" name={name} value={o.value} checked={on} disabled={o.disabled}
              onChange={() => flip(o.value)}
              onFocus={(e) => { if (e.target.matches(":focus-visible")) setFocus(o.value); }}
              onBlur={() => setFocus(undefined)}
              style={{ position: "absolute", opacity: 0, width: 20, height: 20, margin: 0, cursor: "inherit" }}
            />
            <span aria-hidden style={{ display: "grid", placeItems: "center", flexShrink: 0, width: 20, height: 20, borderRadius: `min(7px, ${corner(7)})`, background: on ? ACCENT : FILL3, color: ON_ACCENT, transition: "background .18s" }}>
              <motion.span initial={false} animate={{ scale: on ? 1 : 0 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ display: "grid" }}><Icon name="check" size={14} strokeWidth={3} /></motion.span>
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
