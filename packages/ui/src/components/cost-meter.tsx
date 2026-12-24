import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL1, FILL3, NEGATIVE, SPRING, WARNING } from "./tokens";

export interface CostMeterProps {
  /** Spent so far, in `currency`. */
  spent: number;
  /** Cap for the run. Left out, only the total shows. */
  budget?: number;
  tokens?: number;
  currency?: string;
  /** Share of the budget where the bar turns amber. */
  warnAt?: number;
  className?: string;
}

/** Running cost of a run against its budget. The bar eases as spend climbs, turns amber near the cap and red past it. */
export function CostMeter({ spent, budget, tokens, currency = "USD", warnAt = 0.8, className }: CostMeterProps) {
  const reduce = useReducedMotion();
  const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 2, maximumFractionDigits: n < 1 ? 4 : 2 }).format(n);
  const share = budget ? spent / budget : 0;
  const color = share > 1 ? NEGATIVE : share >= warnAt ? WARNING : ACCENT;
  return (
    <div className={className} style={{ minWidth: 260, display: "grid", gap: 10, padding: 14, borderRadius: corner(18), background: FILL1, boxShadow: EDGE }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
        <span style={{ fontSize: 22, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{money(spent)}</span>
        {budget !== undefined && <span style={{ fontSize: 13, opacity: 0.65, fontVariantNumeric: "tabular-nums" }}>of {money(budget)}</span>}
      </div>
      {budget !== undefined && (
        <div role="meter" aria-label="Budget used" aria-valuemin={0} aria-valuemax={budget} aria-valuenow={Math.min(spent, budget)} style={{ height: 8, borderRadius: 999, background: FILL3, overflow: "hidden" }}>
          <motion.div initial={false} animate={{ scaleX: Math.min(share, 1) }} transition={reduce ? { duration: 0 } : SPRING.calm} style={{ height: "100%", borderRadius: 999, background: color, transformOrigin: "left" }} />
        </div>
      )}
      <span aria-live="polite" style={{ fontSize: 12, opacity: 0.65, fontVariantNumeric: "tabular-nums" }}>
        {budget !== undefined && share > 1 ? `Over budget by ${money(spent - budget)}` : budget !== undefined ? `${money(budget - spent)} left` : ""}{tokens !== undefined ? `${budget !== undefined ? ", " : ""}${tokens.toLocaleString("en-US")} tokens` : ""}
      </span>
    </div>
  );
}
