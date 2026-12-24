import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL1, FILL3, SPRING } from "./tokens";
import { JellySlider } from "./jelly-slider";
import { money, useSpringText } from "./finance";

export interface LoanCalculatorProps {
  /** ISO currency code. */
  currency?: string;
  defaultAmount?: number;
  /** Term in years. */
  defaultYears?: number;
  /** Annual rate in percent. */
  defaultRate?: number;
  maxAmount?: number;
  className?: string;
}

/** Monthly payment from amount, term and rate. Drag a slider and the payment rolls while the bar re-splits into principal and interest. */
export function LoanCalculator({ currency = "USD", defaultAmount = 250000, defaultYears = 25, defaultRate = 5.5, maxAmount = 1000000, className }: LoanCalculatorProps) {
  const reduce = useReducedMotion();
  const [amount, setAmount] = useState(defaultAmount);
  const [years, setYears] = useState(defaultYears);
  const [rate, setRate] = useState(defaultRate);

  const n = years * 12, r = rate / 1200;
  const pay = r ? (amount * r) / (1 - (1 + r) ** -n) : amount / n;
  const total = pay * n, interest = total - amount;
  const share = amount / total;

  const monthly = useSpringText(pay, (v) => money(v, currency, 2));
  const principal = useSpringText(amount, (v) => money(v, currency, 0));
  const intr = useSpringText(interest, (v) => money(v, currency, 0));
  const row = { display: "grid", gap: 12 } as const;
  const head = { display: "flex", justifyContent: "space-between", fontSize: 14 } as const;

  return (
    <div className={className} style={{ display: "grid", gap: 28, width: "100%", maxWidth: 440, padding: 24, borderRadius: corner(28), background: FILL1, boxShadow: EDGE }}>
      <div style={{ display: "grid", gap: 4 }}>
        <span style={{ fontSize: 14, opacity: 0.6 }}>Monthly payment</span>
        <motion.span style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>{monthly}</motion.span>
      </div>

      <div style={{ display: "grid", gap: 24 }}>
        <div style={row}><div style={head}><span>Loan amount</span><b style={{ fontVariantNumeric: "tabular-nums" }}>{money(amount, currency, 0)}</b></div>
          <JellySlider label="Loan amount" min={5000} max={maxAmount} step={5000} value={amount} onChange={setAmount} /></div>
        <div style={row}><div style={head}><span>Term</span><b style={{ fontVariantNumeric: "tabular-nums" }}>{years} years</b></div>
          <JellySlider label="Term in years" min={1} max={40} step={1} value={years} onChange={setYears} /></div>
        <div style={row}><div style={head}><span>Interest rate</span><b style={{ fontVariantNumeric: "tabular-nums" }}>{rate.toFixed(1)}%</b></div>
          <JellySlider label="Interest rate" min={0} max={15} step={0.1} value={rate} onChange={setRate} /></div>
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        <div aria-hidden style={{ position: "relative", height: 14, borderRadius: 999, background: FILL3, overflow: "hidden" }}>
          <motion.div initial={false} animate={{ scaleX: share }} transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, transformOrigin: "left", background: ACCENT }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 14 }}>
          <span style={{ display: "grid", gap: 2 }}><span style={{ opacity: 0.6 }}>Principal</span><motion.b style={{ fontVariantNumeric: "tabular-nums" }}>{principal}</motion.b></span>
          <span style={{ display: "grid", gap: 2, textAlign: "right" }}><span style={{ opacity: 0.6 }}>Total interest</span><motion.b style={{ fontVariantNumeric: "tabular-nums" }}>{intr}</motion.b></span>
        </div>
      </div>
    </div>
  );
}
