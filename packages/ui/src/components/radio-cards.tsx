import { useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, fill, FILL2, FILL3, ON_ACCENT, SPRING, tone } from "./tokens";
import { Icon } from "./icon";
import type { IconName } from "./icons";
import { useCorner } from "./style-provider";

export interface RadioCardOption { value: string; label: string; description?: string; /** Shown at the right of the label, e.g. a price. */ meta?: string; icon?: IconName; disabled?: boolean }

export interface RadioCardsProps {
  options: RadioCardOption[];
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Cards per row. Default 1. */
  columns?: 1 | 2 | 3;
  className?: string;
}

/** Single-choice cards. One tinted pill slides to the card you pick while its round marker fills and ticks. Arrow keys move and select; Home and End jump. */
export function RadioCards({ options, label, value, defaultValue, onChange, columns = 1, className }: RadioCardsProps) {
  const cornerOf = useCorner();
  const [inner, setInner] = useState(defaultValue ?? options.find((o) => !o.disabled)?.value);
  const selected = value ?? inner;
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const id = useId();
  const pick = (v: string) => { if (value === undefined) setInner(v); onChange?.(v); };
  const current = Math.max(0, options.findIndex((o) => o.value === selected));
  return (
    <div className={className} role="radiogroup" aria-label={label} style={{ display: "grid", gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: 8 }}
      onKeyDown={(e) => {
        if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(e.key)) return;
        e.preventDefault();
        const enabled = options.map((o, i) => (!o.disabled ? i : -1)).filter((i) => i >= 0);
        if (!enabled.length) return;
        const at = enabled.indexOf(current);
        const next = e.key === "Home" ? enabled[0] : e.key === "End" ? enabled[enabled.length - 1] : enabled[(at + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? enabled.length - 1 : 1)) % enabled.length];
        pick(options[next].value); buttons.current[next]?.focus();
      }}>
      {options.map((o, i) => {
        const on = o.value === selected;
        return (
          <motion.button key={o.value} ref={(el) => { buttons.current[i] = el; }} type="button" role="radio" aria-checked={on} disabled={o.disabled} tabIndex={on || (!selected && i === 0) ? 0 : -1}
            onClick={() => pick(o.value)} whileTap={reduce || o.disabled ? undefined : { scale: 0.985 }} transition={SPRING.settle}
            style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, width: "100%", minHeight: 68, padding: "14px 16px", border: 0, borderRadius: corner(20), background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", textAlign: "left", cursor: o.disabled ? "not-allowed" : "pointer", opacity: o.disabled ? 0.45 : 1 }}>
            {on && <motion.span layoutId={`${id}-sel`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.lead} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(20), background: tone(14) }} />}
            {o.icon && <span aria-hidden style={{ position: "relative", display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: corner(14), background: on ? ACCENT : FILL3, color: on ? ON_ACCENT : "inherit", flex: "none", transition: "background .2s, color .2s" }}><Icon name={o.icon} size={20} /></span>}
            <span style={{ position: "relative", display: "grid", gap: 2, flex: 1, minWidth: 0 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>{o.label}</span>
              {o.description && <span style={{ fontSize: 13, opacity: 0.65, lineHeight: 1.35 }}>{o.description}</span>}
            </span>
            {o.meta && <span style={{ position: "relative", fontSize: 14, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{o.meta}</span>}
            <span aria-hidden style={{ position: "relative", width: 24, height: 24, borderRadius: 999, flex: "none", display: "grid", placeItems: "center", background: on ? ACCENT : fill(22), color: ON_ACCENT, transition: "background .2s" }}>
              <motion.span initial={false} animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={SPRING.pop} style={{ display: "grid" }}><Icon name="check" size={14} strokeWidth={3} /></motion.span>
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
