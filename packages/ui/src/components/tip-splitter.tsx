import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, FILL3, ON_ACCENT, SPRING } from "./tokens";
import { money, useSpringText } from "./finance";
import { useCorner } from "./style-provider";

export interface TipSplitterProps {
  defaultBill?: number;
  defaultTip?: number;
  defaultPeople?: number;
  /** Tip choices in percent. Default 10, 15, 20, 25. */
  tips?: number[];
  currency?: string;
  className?: string;
}

/** Split a bill. Type the total, pick a tip, set the headcount: each person's share rolls to the new figure. Cents are rounded up so the table never comes up short. */
export function TipSplitter({ defaultBill = 86.4, defaultTip = 15, defaultPeople = 3, tips = [10, 15, 20, 25], currency = "USD", className }: TipSplitterProps) {
  const cornerOf = useCorner();
  const [bill, setBill] = useState(String(defaultBill));
  const [tip, setTip] = useState(defaultTip);
  const [people, setPeople] = useState(defaultPeople);
  const id = useId();
  const reduce = useReducedMotion();
  const b = Math.max(0, parseFloat(bill) || 0);
  const total = b * (1 + tip / 100);
  const each = Math.ceil((total / people) * 100) / 100;
  const share = useSpringText(each, (v) => money(v, currency, 2));
  const sum = useSpringText(total, (v) => money(v, currency, 2));
  const tipAmt = useSpringText(total - b, (v) => money(v, currency, 2));
  const step = (d: number) => setPeople((p) => Math.max(1, Math.min(50, p + d)));
  const round: React.CSSProperties = { border: 0, width: 40, height: 40, borderRadius: corner(999), font: "inherit", fontSize: 20, lineHeight: 1, cursor: "pointer", background: FILL3, color: "inherit" };

  return (
    <section aria-label="Split the bill" className={className} style={{ width: "100%", maxWidth: 360, borderRadius: corner(28), padding: 24, background: FILL2, boxShadow: EDGE }}>
      <label htmlFor={id} style={{ fontSize: 13, opacity: 0.65 }}>Bill</label>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 2, borderRadius: corner(16), background: FILL3, padding: "10px 16px" }}>
        <span aria-hidden style={{ fontSize: 22, opacity: 0.55 }}>{money(0, currency, 0).replace(/[\d.,\s]/g, "")}</span>
        <input id={id} inputMode="decimal" value={bill} onChange={(e) => setBill(e.target.value.replace(/[^\d.]/g, ""))} onFocus={(e) => e.target.select()} style={{ width: "100%", minWidth: 0, border: 0, outline: "none", background: "none", color: "inherit", font: "inherit", fontSize: 28, fontWeight: 700, fontVariantNumeric: "tabular-nums" }} />
      </div>

      <div role="radiogroup" aria-label="Tip" style={{ display: "flex", gap: 4, marginTop: 16, borderRadius: corner(999), padding: 4, background: FILL3 }}>
        {tips.map((t) => (
          <button key={t} type="button" role="radio" aria-checked={tip === t} onClick={() => setTip(t)} style={{ position: "relative", flex: 1, border: 0, borderRadius: corner(999), padding: "8px 0", font: "inherit", fontWeight: 600, fontSize: 14, cursor: "pointer", background: "none", color: tip === t ? ON_ACCENT : "inherit", transition: "color .2s" }}>
            {tip === t && <motion.span layoutId={`${id}-tip`} transition={reduce ? { duration: 0 } : SPRING.settle} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(999), background: ACCENT }} />}
            <span style={{ position: "relative" }}>{t}%</span>
          </button>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 }}>
        <span style={{ fontSize: 14 }}>People</span>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <motion.button type="button" aria-label="One fewer person" disabled={people <= 1} whileTap={{ scale: 0.9 }} transition={SPRING.pop} onClick={() => step(-1)} style={{ ...round, opacity: people <= 1 ? 0.4 : 1 }}>−</motion.button>
          <span aria-live="polite" style={{ minWidth: 24, textAlign: "center", fontSize: 18, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{people}</span>
          <motion.button type="button" aria-label="One more person" whileTap={{ scale: 0.9 }} transition={SPRING.pop} onClick={() => step(1)} style={round}>+</motion.button>
        </div>
      </div>

      <div style={{ marginTop: 20, borderRadius: corner(20), padding: "16px 18px", background: ACCENT, color: ON_ACCENT }}>
        <p style={{ margin: 0, fontSize: 13, opacity: 0.8 }}>Each person pays</p>
        <motion.p aria-live="polite" style={{ margin: "2px 0 0", fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>{share}</motion.p>
        <p style={{ margin: "6px 0 0", fontSize: 13, opacity: 0.8, display: "flex", gap: 6, flexWrap: "wrap" }}><span>Tip</span><motion.span style={{ fontVariantNumeric: "tabular-nums" }}>{tipAmt}</motion.span><span>of</span><motion.span style={{ fontVariantNumeric: "tabular-nums" }}>{sum}</motion.span></p>
      </div>
    </section>
  );
}
