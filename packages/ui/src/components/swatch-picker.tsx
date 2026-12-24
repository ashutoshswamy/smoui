import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { corner, SPRING } from "./tokens";

export interface Swatch {
  /** Any CSS colour. */
  color: string;
  /** Read out to screen readers and shown on hover. */
  name: string;
}

export interface SwatchPickerProps {
  swatches: Swatch[];
  /** Accessible name of the group. */
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (color: string) => void;
  /** Form field name. */
  name?: string;
  className?: string;
}

/** One colour from a fixed set. The chosen swatch shrinks inside a ring of its own colour. For any colour at all, use ColorPicker. */
export function SwatchPicker({ swatches, label, value, defaultValue, onChange, name, className }: SwatchPickerProps) {
  const auto = useId();
  const [inner, setInner] = useState(defaultValue ?? swatches[0]?.color);
  const [focus, setFocus] = useState<string>();
  const cur = value ?? inner;
  const reduce = useReducedMotion();
  return (
    <div role="radiogroup" aria-label={label} className={className} style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {swatches.map((s) => {
        const on = s.color === cur;
        return (
          <label key={s.color} title={s.name} style={{ position: "relative", display: "grid", placeItems: "center", width: 36, height: 36, borderRadius: corner(12), cursor: "pointer", background: on || focus === s.color ? `color-mix(in srgb, ${s.color} ${on ? 38 : 20}%, transparent)` : "transparent", transition: "background .18s" }}>
            <input
              type="radio" name={name ?? auto} value={s.color} checked={on} aria-label={s.name}
              onChange={() => { setInner(s.color); onChange?.(s.color); }}
              onFocus={(e) => { if (e.target.matches(":focus-visible")) setFocus(s.color); }}
              onBlur={() => setFocus(undefined)}
              style={{ position: "absolute", inset: 0, opacity: 0, width: "100%", height: "100%", margin: 0, cursor: "inherit" }}
            />
            <motion.span aria-hidden initial={false} animate={{ scale: on ? 0.78 : 1 }} transition={reduce ? { duration: 0 } : SPRING.pop} style={{ width: 28, height: 28, borderRadius: corner(9), background: s.color, pointerEvents: "none" }} />
          </label>
        );
      })}
    </div>
  );
}
