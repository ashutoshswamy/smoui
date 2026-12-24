import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, INVERSE, LIFT, ON_INVERSE, SPRING, SURFACE } from "./tokens";
import { ICONS } from "./icons";
import { MeshArt } from "./avatar";
import { RollingNumber } from "./rolling-number";
import type { Billing } from "./billing-toggle";

export interface PricingCardProps {
  name: string;
  description?: string;
  monthly: number;
  /** Per-month price when billed yearly. Defaults to `monthly`. */
  yearly?: number;
  /** Which price to show. Pair with BillingToggle. */
  billing?: Billing;
  features: string[];
  cta?: string;
  onSelect?: () => void;
  /** Badge in the corner, e.g. "Most popular". */
  badge?: string;
  /** Put the card on a grainy mesh and lift it. */
  featured?: boolean;
  /** 0-7, mesh colors for the featured card. */
  palette?: number;
  currency?: string;
  className?: string;
}

/** One plan card. The price rolls when billing changes, features tick in one by one as it scrolls into view, and the featured card sits on grainy mesh. */
export function PricingCard({ name, description, monthly, yearly, billing = "monthly", features, cta = "Choose plan", onSelect, badge, featured, palette = 1, currency = "$", className }: PricingCardProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const price = billing === "yearly" ? yearly ?? monthly : monthly;
  const ink = featured ? "#0b0d12" : "inherit";

  return (
    <motion.article
      ref={ref}
      className={className}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={SPRING.settle}
      style={{ position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", gap: 18, padding: 22, borderRadius: corner(26), width: "100%", maxWidth: 300, background: SURFACE, boxShadow: EDGE, color: ink }}
    >
      {featured && <div aria-hidden style={{ position: "absolute", inset: 0 }}><MeshArt palette={palette} seed={name} /></div>}
      <div style={{ position: "relative", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{name}</h3>
          {description && <p style={{ margin: "2px 0 0", fontSize: 13, opacity: 0.7 }}>{description}</p>}
        </div>
        {badge && <span style={{ padding: "4px 10px", borderRadius: corner(999), fontSize: 12, fontWeight: 600, background: featured ? "rgba(11,13,18,.12)" : FILL2, boxShadow: EDGE, whiteSpace: "nowrap" }}>{badge}</span>}
      </div>
      <p style={{ position: "relative", margin: 0, display: "flex", alignItems: "baseline", gap: 2, fontSize: 44, fontWeight: 600, letterSpacing: "-0.04em" }} aria-label={`${currency}${price} per month, billed ${billing}`}>
        <span aria-hidden style={{ fontSize: 26 }}>{currency}</span>
        <RollingNumber value={price} />
        <span aria-hidden style={{ fontSize: 14, fontWeight: 400, letterSpacing: 0, opacity: 0.65, marginLeft: 6 }}>/ month</span>
      </p>
      <ul style={{ position: "relative", margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 10, fontSize: 14 }}>
        {features.map((f, i) => (
          <li key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span aria-hidden style={{ display: "grid", placeItems: "center", width: 20, height: 20, borderRadius: 999, background: featured ? "rgba(11,13,18,.14)" : FILL2, flexShrink: 0 }}>
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <motion.path d={ICONS.check[0].d} initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: inView ? 1 : 0 }} transition={{ duration: 0.3, delay: 0.2 + i * 0.08 }} />
              </svg>
            </span>
            {f}
          </li>
        ))}
      </ul>
      <motion.button
        type="button"
        onClick={onSelect}
        whileTap={{ scale: 0.96 }}
        transition={SPRING.pop}
        style={{ position: "relative", marginTop: "auto", height: 46, border: 0, borderRadius: corner(14), font: "inherit", fontSize: 15, fontWeight: 600, cursor: "pointer", background: featured ? "#0b0d12" : INVERSE, boxShadow: LIFT, color: featured ? "#fff" : ON_INVERSE }}
      >
        {cta}
      </motion.button>
    </motion.article>
  );
}
