import { useState } from "react";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { RollingNumber } from "./rolling-number";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL1, FILL2, LIFT, NEGATIVE, ON_ACCENT, POSITIVE, SPRING, SURFACE } from "./tokens";

export interface OrderLine {
  label: string;
  /** In whole currency units. */
  price: number;
}

export interface OrderSummaryProps {
  items: OrderLine[];
  /** Promo codes and the percent each takes off, e.g. { SPRING20: 20 }. */
  codes?: Record<string, number>;
  /** Percent, applied after the discount. */
  taxRate?: number;
  currency?: string;
  cta?: string;
  className?: string;
}

/** A checkout total. Type a promo code and a discount line slides in while the total rolls down; a wrong code shakes the field. Tax and total update live. */
export function OrderSummary({ items, codes = {}, taxRate = 0, currency = "$", cta = "Pay now", className }: OrderSummaryProps) {
  const [draft, setDraft] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const shake = useAnimationControls();
  const reduce = useReducedMotion();
  const sub = items.reduce((a, b) => a + b.price, 0);
  const pct = applied ? codes[applied] ?? 0 : 0;
  const disc = Math.round(sub * pct) / 100, tax = Math.round((sub - disc) * taxRate) / 100, total = sub - disc + tax, cents = Math.round(total * 100);
  const money = (n: number) => `${currency}${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

  const apply = () => {
    const code = draft.trim().toUpperCase();
    if (!code) return;
    if (codes[code] !== undefined) { setApplied(code); setDraft(""); setError(false); }
    else { setError(true); if (!reduce) shake.start({ x: [0, -8, 8, -5, 5, 0], transition: { duration: 0.35 } }); }
  };

  return (
    <div className={className} style={{ width: "100%", borderRadius: corner(26), background: SURFACE, boxShadow: EDGE, padding: 20 }}>
      <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Order summary</div>
      <div style={{ display: "grid", gap: 8, fontSize: 14, fontVariantNumeric: "tabular-nums" }}>
        {items.map((it) => <div key={it.label} style={{ display: "flex", justifyContent: "space-between" }}><span style={{ opacity: 0.75 }}>{it.label}</span><span>{money(it.price)}</span></div>)}
        <AnimatePresence initial={false}>
          {applied && (
            <motion.div key="disc" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ height: SPRING.calm, opacity: { duration: 0.2 } }} style={{ overflow: "hidden", color: POSITIVE }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span style={{ padding: "2px 8px", borderRadius: corner(999), background: FILL2, boxShadow: EDGE, fontSize: 12, fontWeight: 700, color: "inherit" }}>{applied}</span>{pct}% off
                  <button type="button" aria-label="Remove code" onClick={() => setApplied(null)} style={{ border: 0, background: "transparent", color: "inherit", cursor: "pointer", display: "grid", padding: 2, opacity: 0.7 }}><Icon name="xMark" size={14} strokeWidth={2.4} /></button>
                </span>
                <span>−{money(disc)}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {taxRate > 0 && <div style={{ display: "flex", justifyContent: "space-between", opacity: 0.6 }}><span>Tax ({taxRate}%)</span><span>{money(tax)}</span></div>}
      </div>

      <motion.form animate={shake} onSubmit={(e) => { e.preventDefault(); apply(); }} style={{ display: "flex", gap: 6, marginTop: 16 }}>
        <input value={draft} onChange={(e) => { setDraft(e.target.value); setError(false); }} placeholder="Promo code" aria-label="Promo code" aria-invalid={error}
          style={{ flex: 1, minWidth: 0, border: 0, outline: "none", borderRadius: corner(14), padding: "11px 14px", background: FILL1, boxShadow: EDGE, color: error ? NEGATIVE : "inherit", font: "inherit", fontSize: 14, textTransform: "uppercase" }} />
        <button type="submit" style={{ border: 0, borderRadius: corner(14), padding: "0 16px", background: FILL2, boxShadow: EDGE, color: "inherit", font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Apply</button>
      </motion.form>
      <div style={{ minHeight: 20, marginTop: 6, fontSize: 12.5, color: NEGATIVE }}>
        <AnimatePresence>{error && <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={FADE_BLUR} style={{ display: "block" }}>That code is not valid.</motion.span>}</AnimatePresence>
      </div>

      <div aria-hidden style={{ height: 1, background: FILL2, marginTop: 6 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 14 }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>Total</span>
        {/* Everything shares one text baseline: RollingNumber reports the digits' own. */}
        <span style={{ fontSize: 30, lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.03em", display: "inline-flex", alignItems: "baseline" }}>
          {currency}<RollingNumber value={Math.floor(cents / 100)} />
          {cents % 100 ? <span style={{ fontSize: "0.55em", opacity: 0.6, marginLeft: 1 }}>.{String(cents % 100).padStart(2, "0")}</span> : null}
        </span>
      </div>
      <motion.button type="button" whileTap={{ scale: 0.97 }} transition={SPRING.pop} style={{ width: "100%", marginTop: 16, border: 0, borderRadius: corner(16), padding: "14px 18px", background: ACCENT, boxShadow: LIFT, color: ON_ACCENT, font: "inherit", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>{cta}</motion.button>
    </div>
  );
}
