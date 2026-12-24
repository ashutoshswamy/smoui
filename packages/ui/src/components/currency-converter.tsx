import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL1, FILL3, INVERSE, ON_INVERSE, SPRING } from "./tokens";
import { Paths } from "./icon";
import { money, useSpringText } from "./finance";

export interface CurrencySwapProps {
  /** Units of each currency per one unit of any common base. Only the ratios matter. */
  rates: Record<string, number>;
  defaultFrom?: string;
  defaultTo?: string;
  defaultAmount?: number;
  className?: string;
}

const group = (int: string) => int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/** Two-way converter. Type an amount and the result eases to its value; the swap button turns the pair around. */
export function CurrencySwap({ rates, defaultFrom, defaultTo, defaultAmount = 100, className }: CurrencySwapProps) {
  const codes = Object.keys(rates);
  const reduce = useReducedMotion();
  const id = useId();
  const [from, setFrom] = useState(defaultFrom ?? codes[0]);
  const [to, setTo] = useState(defaultTo ?? codes[1] ?? codes[0]);
  const [text, setText] = useState(group(String(defaultAmount)));
  const [turns, setTurns] = useState(0);
  const [focus, setFocus] = useState(false);

  const amt = parseFloat(text.replace(/,/g, "")) || 0;
  const rate = rates[to] / rates[from];
  const out = useSpringText(amt * rate, (v) => money(v, to));

  const type = (raw: string) => {
    const [i, ...rest] = raw.replace(/[^\d.]/g, "").split(".");
    setText(group(i.replace(/^0+(?=\d)/, "").slice(0, 12)) + (rest.length ? "." + rest.join("").slice(0, 2) : ""));
  };
  const swap = () => { setFrom(to); setTo(from); setTurns((t) => t + 1); };
  const pick = (value: string, set: (c: string) => void, label: string) => (
    <select aria-label={label} value={value} onChange={(e) => set(e.target.value)} style={{ appearance: "none", height: 38, padding: "0 16px", border: 0, outline: "none", borderRadius: corner(999), background: FILL3, color: "inherit", font: "inherit", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
      {codes.map((c) => <option key={c} value={c}>{c}</option>)}
    </select>
  );
  const panel = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "16px 18px", borderRadius: corner(24), background: FILL1, boxShadow: EDGE } as const;
  const big = { fontSize: 30, fontWeight: 600, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums", minWidth: 0 } as const;

  return (
    <div className={className} style={{ display: "grid", gap: 14, width: "100%", maxWidth: 420 }}>
      <div style={{ position: "relative", display: "grid", gap: 6 }}>
        <div style={panel}>
          <div style={{ display: "grid", gap: 4, minWidth: 0 }}>
            <label htmlFor={id} style={{ fontSize: 13, opacity: 0.6 }}>You send</label>
            <input
              id={id} inputMode="decimal" autoComplete="off" value={text} placeholder="0"
              onChange={(e) => type(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
              style={{ ...big, width: "100%", padding: 0, border: 0, background: "transparent", color: "inherit", fontFamily: "inherit", caretColor: ACCENT, outline: "none" }}
            />
          </div>
          {pick(from, setFrom, "From currency")}
        </div>
        <div style={panel}>
          <div style={{ display: "grid", gap: 4, minWidth: 0 }}>
            <span style={{ fontSize: 13, opacity: 0.6 }}>They get</span>
            <motion.output aria-live="polite" style={{ ...big, display: "block", overflow: "hidden", textOverflow: "ellipsis" }}>{out}</motion.output>
          </div>
          {pick(to, setTo, "To currency")}
        </div>
        <motion.button
          type="button" aria-label="Swap currencies" onClick={swap}
          whileTap={{ scale: 0.9 }}
          animate={{ rotate: turns * 180 }}
          transition={reduce ? { duration: 0 } : SPRING.settle}
          style={{ position: "absolute", left: "50%", top: "50%", x: "-50%", y: "-50%", display: "grid", placeItems: "center", width: 40, height: 40, padding: 0, border: 0, borderRadius: corner(999), background: INVERSE, color: ON_INVERSE, cursor: "pointer", boxShadow: "0 0 0 5px var(--smoui-ring, Canvas)" }}
        >
          <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: "rotate(90deg)" }}><Paths name="arrowsRightLeft" /></svg>
        </motion.button>
      </div>
      <p style={{ margin: 0, textAlign: "center", fontSize: 13, opacity: 0.6, fontVariantNumeric: "tabular-nums" }}>1 {from} = {rate.toLocaleString("en-US", { maximumFractionDigits: 4 })} {to}</p>
    </div>
  );
}
