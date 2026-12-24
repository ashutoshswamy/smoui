import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "./icon";
import { RollingNumber } from "./rolling-number";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL1, FILL2, POSITIVE, SPRING, SURFACE } from "./tokens";

export interface SeatTier {
  /** Seats needed. */
  from: number;
  /** Percent off the whole bill. */
  off: number;
}

export interface SeatsCalculatorProps {
  /** Price of one seat per period. */
  perSeat: number;
  min?: number;
  max?: number;
  defaultSeats?: number;
  /** Volume discounts, lowest first. */
  tiers?: SeatTier[];
  currency?: string;
  period?: string;
  onChange?: (seats: number, total: number) => void;
  className?: string;
}

const m = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

/** Pick how many seats. The total rolls digit by digit, a discount line slides in when a tier unlocks, and a nudge tells you how many more seats earn the next one. */
export function SeatsCalculator({ perSeat, min = 1, max = 500, defaultSeats = 5, tiers = [], currency = "$", period = "/mo", onChange, className }: SeatsCalculatorProps) {
  const [seats, setSeats] = useState(clamp(defaultSeats, min, max));
  const tier = [...tiers].reverse().find((t) => seats >= t.from);
  const next = tiers.find((t) => seats < t.from);
  const gross = seats * perSeat, off = tier ? Math.round(gross * tier.off) / 100 : 0, total = gross - off;
  const set = (n: number) => { const v = clamp(n, min, max); setSeats(v); onChange?.(v, v * perSeat - (([...tiers].reverse().find((t) => v >= t.from)?.off ?? 0) * v * perSeat) / 100); };
  const btn = { width: 40, height: 40, border: 0, borderRadius: corner(14), background: FILL2, boxShadow: EDGE, color: "inherit", display: "grid", placeItems: "center", cursor: "pointer" } as const;

  return (
    <div className={className} style={{ width: "100%", borderRadius: corner(26), background: SURFACE, boxShadow: EDGE, padding: 20 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Seats</div>
          <div style={{ fontSize: 13, opacity: 0.6, marginTop: 2 }}>{currency}{perSeat} per seat{period}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: 4, borderRadius: corner(18), background: FILL1, boxShadow: EDGE }}>
          <motion.button type="button" aria-label="Remove a seat" disabled={seats <= min} onClick={() => set(seats - 1)} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={{ ...btn, opacity: seats <= min ? 0.35 : 1 }}><Icon name="minus" size={18} strokeWidth={2.4} /></motion.button>
          <input aria-label="Seats" inputMode="numeric" value={seats} onChange={(e) => { const n = parseInt(e.target.value.replace(/\D/g, ""), 10); set(Number.isNaN(n) ? min : n); }} style={{ width: 52, border: 0, outline: "none", background: "transparent", color: "inherit", font: "inherit", fontSize: 18, fontWeight: 600, textAlign: "center", fontVariantNumeric: "tabular-nums" }} />
          <motion.button type="button" aria-label="Add a seat" disabled={seats >= max} onClick={() => set(seats + 1)} whileTap={{ scale: 0.88 }} transition={SPRING.pop} style={{ ...btn, opacity: seats >= max ? 0.35 : 1 }}><Icon name="plus" size={18} strokeWidth={2.4} /></motion.button>
        </div>
      </div>

      <div style={{ margin: "18px 0 6px", display: "grid", gap: 6, fontSize: 13.5, fontVariantNumeric: "tabular-nums" }}>
        <div style={{ display: "flex", justifyContent: "space-between", opacity: 0.7 }}><span>{seats} × {currency}{perSeat}</span><span>{currency}{m(gross)}</span></div>
        <AnimatePresence initial={false}>
          {tier && (
            <motion.div key="off" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ height: SPRING.calm, opacity: { duration: 0.2 } }} style={{ overflow: "hidden", color: POSITIVE }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>{tier.off}% volume discount</span><span>−{currency}{m(off)}</span></div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 4, fontSize: 38, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 8 }}>
        <span>{currency}</span><RollingNumber value={total} /><span style={{ fontSize: 15, fontWeight: 500, opacity: 0.55, letterSpacing: 0 }}>{period}</span>
      </div>

      <div style={{ minHeight: 22, marginTop: 8, fontSize: 13 }}>
        <AnimatePresence mode="wait" initial={false}>
          {next ? (
            <motion.div key={`n${next.from}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={FADE_BLUR} style={{ display: "flex", alignItems: "center", gap: 6, opacity: 0.7 }}>
              <Icon name="sparkles" size={15} style={{ color: ACCENT }} />Add {next.from - seats} more to save {next.off}%
            </motion.div>
          ) : tier ? (
            <motion.div key="best" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={FADE_BLUR} style={{ display: "flex", alignItems: "center", gap: 6, color: POSITIVE }}>
              <Icon name="check" size={15} strokeWidth={2.4} />Best volume rate applied
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
