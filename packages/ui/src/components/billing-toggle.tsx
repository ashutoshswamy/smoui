import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FADE_BLUR, FILL1, INVERSE, ON_INVERSE, POSITIVE, SPRING } from "./tokens";
import { useStretchTrack } from "./stretch";

export type Billing = "monthly" | "yearly";

export interface BillingToggleProps {
  value?: Billing;
  defaultValue?: Billing;
  onChange?: (value: Billing) => void;
  /** Badge that pops in beside Yearly, e.g. "Save 20%". */
  saveLabel?: string;
  className?: string;
}

const OPTIONS: { id: Billing; label: string }[] = [{ id: "monthly", label: "Monthly" }, { id: "yearly", label: "Yearly" }];

/** Monthly/yearly switch. An inverse thumb stretches to the choice and a savings badge pops in when you pick yearly. Arrow keys move it. */
export function BillingToggle({ value, defaultValue = "monthly", onChange, saveLabel = "Save 20%", className }: BillingToggleProps) {
  const [inner, setInner] = useState<Billing>(defaultValue);
  const cur = value ?? inner;
  const idx = OPTIONS.findIndex((o) => o.id === cur);
  const track = useStretchTrack(idx);
  const reduce = useReducedMotion();
  const pick = (id: Billing) => { setInner(id); onChange?.(id); };

  return (
    <div className={className} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <div
        ref={track.container}
        role="radiogroup"
        aria-label="Billing period"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); pick(OPTIONS[(idx + 1) % 2].id); }
        }}
        style={{ position: "relative", display: "inline-flex", padding: 4, borderRadius: corner(999), background: FILL1, boxShadow: EDGE }}
      >
        <motion.span aria-hidden style={{ ...track.style, top: 4, bottom: 4, borderRadius: corner(999), background: INVERSE }} />
        {OPTIONS.map((o, i) => (
          <button
            key={o.id}
            ref={track.item(i)}
            type="button"
            role="radio"
            aria-checked={o.id === cur}
            tabIndex={o.id === cur ? 0 : -1}
            onClick={() => pick(o.id)}
            style={{ position: "relative", padding: "8px 18px", border: 0, borderRadius: corner(999), background: "transparent", font: "inherit", fontSize: 14, fontWeight: 500, cursor: "pointer", color: o.id === cur ? ON_INVERSE : "inherit", opacity: o.id === cur ? 1 : 0.65, transition: "color .2s, opacity .2s" }}
          >
            {o.label}
          </button>
        ))}
      </div>
      <AnimatePresence initial={false}>
        {cur === "yearly" && saveLabel && (
          <motion.span
            key="save"
            initial={reduce ? false : { opacity: 0, scale: 0.5, x: -8 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.7, x: -6, transition: { duration: 0.12 } }}
            transition={{ default: SPRING.pop, opacity: FADE_BLUR.opacity }}
            style={{ padding: "4px 10px", borderRadius: corner(999), fontSize: 12, fontWeight: 600, color: POSITIVE, background: `color-mix(in srgb, ${POSITIVE} 14%, transparent)`, whiteSpace: "nowrap", transformOrigin: "0 50%" }}
          >
            {saveLabel}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
