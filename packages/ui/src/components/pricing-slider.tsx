import type { ReactNode } from "react";
import { useState } from "react";
import { motion } from "motion/react";
import { corner, EDGE, FILL1, INVERSE, LIFT, ON_INVERSE, SPRING } from "./tokens";
import { ICONS } from "./icons";
import { JellySlider } from "./jelly-slider";
import { RollingNumber } from "./rolling-number";

export interface PricingStep {
  /** What the slider shows at this step, e.g. "50k requests". */
  label: string;
  /** Price per month at this step. */
  price: number;
}

export interface PricingSliderProps {
  steps: PricingStep[];
  title?: ReactNode;
  features?: string[];
  cta?: string;
  onSelect?: (step: PricingStep) => void;
  currency?: string;
  className?: string;
}

/** Usage-based pricing. Drag the jelly thumb through the tiers; the label rides in its bubble and the price rolls to match. */
export function PricingSlider({ steps, title = "Pay for what you use", features = [], cta = "Get started", onSelect, currency = "$", className }: PricingSliderProps) {
  const [i, setI] = useState(Math.floor((steps.length - 1) / 2));
  const cur = steps[i];
  return (
    <div className={className} style={{ display: "grid", gap: 22, width: "100%", maxWidth: 360, padding: 24, borderRadius: corner(28), background: FILL1, boxShadow: EDGE }}>
      <div>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{title}</h3>
        <p style={{ margin: "4px 0 0", fontSize: 13, opacity: 0.65 }}>Slide to your expected usage.</p>
      </div>
      <JellySlider label="Monthly usage" min={0} max={steps.length - 1} step={1} defaultValue={i} onChange={setI} format={(v) => steps[v].label} />
      <p style={{ margin: 0, display: "flex", alignItems: "baseline", gap: 2, fontSize: 48, fontWeight: 600, letterSpacing: "-0.04em" }} aria-live="polite" aria-label={`${currency}${cur.price} per month for ${cur.label}`}>
        <span aria-hidden style={{ fontSize: 28 }}>{currency}</span>
        <RollingNumber value={cur.price} />
        <span aria-hidden style={{ fontSize: 14, fontWeight: 400, letterSpacing: 0, opacity: 0.65, marginLeft: 6 }}>/ month</span>
      </p>
      {features.length > 0 && (
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 8, fontSize: 14 }}>
          {features.map((f) => (
            <li key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <svg aria-hidden viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS.check[0].d} /></svg>
              {f}
            </li>
          ))}
        </ul>
      )}
      <motion.button type="button" whileTap={{ scale: 0.97 }} transition={SPRING.pop} onClick={() => onSelect?.(cur)} style={{ height: 46, border: 0, borderRadius: corner(14), font: "inherit", fontSize: 15, fontWeight: 600, cursor: "pointer", background: INVERSE, boxShadow: LIFT, color: ON_INVERSE }}>
        {cta}
      </motion.button>
    </div>
  );
}
