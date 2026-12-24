import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, SPRING, SURFACE } from "./tokens";
import { useCorner } from "./style-provider";

export interface SegmentedControlProps {
  options: { value: string; label: string }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Accessible name. */
  label: string;
  className?: string;
}

/** Radio group as a sliding pill. The pill is one element that glides between segments. Arrow keys move and select. */
export function SegmentedControl({ options, value, defaultValue, onChange, label, className }: SegmentedControlProps) {
  const cornerOf = useCorner();
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value);
  const cur = value ?? inner;
  const id = useId();
  const reduce = useReducedMotion();
  const pick = (v: string) => { setInner(v); onChange?.(v); };

  const key = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = options[(i + d + options.length) % options.length];
    pick(next.value);
    (e.currentTarget.parentElement?.children[options.indexOf(next)] as HTMLElement | undefined)?.focus();
  };

  return (
    <div role="radiogroup" aria-label={label} className={className} style={{ display: "inline-flex", padding: 4, borderRadius: corner(999), background: FILL2, boxShadow: EDGE, gap: 0 }}>
      {options.map((o, i) => {
        const on = o.value === cur;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => pick(o.value)}
            onKeyDown={(e) => key(e, i)}
            style={{ position: "relative", border: 0, background: "none", color: "inherit", font: "inherit", fontSize: 14, fontWeight: 600, padding: "9px 18px", borderRadius: corner(999), cursor: "pointer", opacity: on ? 1 : 0.6, transition: "opacity .2s", whiteSpace: "nowrap" }}
          >
            {on && (
              <motion.span
                layoutId={`seg-${id}`}
                aria-hidden
                transition={reduce ? { duration: 0 } : SPRING.soft}
                style={{ position: "absolute", inset: 0, borderRadius: cornerOf(999), background: SURFACE }}
              />
            )}
            <span style={{ position: "relative" }}>{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
