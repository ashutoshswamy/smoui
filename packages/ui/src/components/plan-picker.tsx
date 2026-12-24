import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { ACCENT, corner, EDGE, FILL1, ON_ACCENT, SPRING, SURFACE, tone } from "./tokens";
import { useCorner } from "./style-provider";

export interface Plan {
  id: string;
  name: string;
  price: number;
  /** Line under the name. */
  description?: string;
  /** Small pill, e.g. "Popular". */
  badge?: string;
}

export interface PlanPickerProps {
  plans: Plan[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  currency?: string;
  /** Shown after each price, e.g. "/mo". */
  period?: string;
  label?: string;
  className?: string;
}

/** Plans as a radio list. One tinted block glides to the chosen plan on a spring, the radio fills with a pop, and arrow keys move the choice. */
export function PlanPicker({ plans, value, defaultValue, onChange, currency = "$", period = "/mo", label = "Choose a plan", className }: PlanPickerProps) {
  const cornerOf = useCorner();
  const [inner, setInner] = useState(defaultValue ?? plans[0]?.id);
  const sel = value ?? inner;
  const id = useId();
  const reduce = useReducedMotion();
  const pick = (p: string) => { setInner(p); onChange?.(p); };
  const move = (i: number, d: number) => { const n = plans[(i + d + plans.length) % plans.length]; pick(n.id); document.getElementById(`${id}-${n.id}`)?.focus(); };

  return (
    <div role="radiogroup" aria-label={label} className={className} style={{ display: "grid", gap: 8, width: "100%" }}>
      {plans.map((p, i) => {
        const on = sel === p.id;
        return (
          <button
            key={p.id} id={`${id}-${p.id}`} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1}
            onClick={() => pick(p.id)} onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); move(i, 1); } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); move(i, -1); } }}
            style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", border: 0, borderRadius: corner(20), background: FILL1, boxShadow: EDGE, color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer" }}
          >
            {on && <motion.span layoutId={`${id}-hl`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(20), background: tone(14) }} />}
            <span aria-hidden style={{ position: "relative", width: 24, height: 24, borderRadius: 99, background: on ? ACCENT : SURFACE, display: "grid", placeItems: "center", color: ON_ACCENT, flexShrink: 0, transition: "background .2s" }}>
              <motion.span animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={SPRING.pop} style={{ display: "grid" }}><Icon name="check" size={14} strokeWidth={3} /></motion.span>
            </span>
            <span style={{ position: "relative", flex: 1, minWidth: 0 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600 }}>
                {p.name}
                {p.badge && <span style={{ padding: "2px 9px", borderRadius: corner(999), background: SURFACE, boxShadow: EDGE, fontSize: 11.5, fontWeight: 600 }}>{p.badge}</span>}
              </span>
              {p.description && <span style={{ display: "block", fontSize: 13, opacity: 0.6, marginTop: 2 }}>{p.description}</span>}
            </span>
            <span style={{ position: "relative", fontSize: 18, fontWeight: 600, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>
              {currency}{p.price.toLocaleString("en-US")}<span style={{ fontSize: 12.5, fontWeight: 500, opacity: 0.55 }}>{p.price === 0 ? "" : period}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
