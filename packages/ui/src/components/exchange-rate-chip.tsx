import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { useSpringText } from "./finance";
import { corner, EDGE, FILL2, FILL3, NEGATIVE, POSITIVE, RING, SPRING } from "./tokens";

export interface ExchangeRateChipProps {
  /** ISO code of the currency you hold. */
  from: string;
  /** ISO code of the currency you get. */
  to: string;
  /** How many `to` one `from` buys. */
  rate: number;
  /** The rate a moment ago, for the change. Left out, the chip compares with the last rate it was given. */
  previous?: number;
  /** Decimals shown. Defaults to 4, or 2 for a rate of 100 and up. */
  decimals?: number;
  /** Show a button that flips the pair. */
  swappable?: boolean;
  className?: string;
}

/** "1 USD = 0.9214 EUR" as a chip. The rate eases to each update, the chip washes green or red for a beat, a change pill turns with its sign, and the swap button flips the pair. */
export function ExchangeRateChip({ from, to, rate, previous, decimals, swappable = true, className }: ExchangeRateChipProps) {
  const reduce = useReducedMotion();
  const seen = useRef(rate);
  const [auto, setAuto] = useState(0);
  const [pulse, setPulse] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [key, setKey] = useState(false);

  useEffect(() => {
    if (seen.current !== rate) {
      if (previous === undefined) setAuto(((rate - seen.current) / seen.current) * 100);
      setPulse((n) => n + 1);
      seen.current = rate;
    }
  }, [rate, previous]);

  const change = previous !== undefined ? ((rate - previous) / previous) * 100 : auto;
  const shown = flipped ? 1 / rate : rate;
  const delta = flipped ? (1 / (1 + change / 100) - 1) * 100 : change;
  const digits = decimals ?? (shown >= 100 ? 2 : 4);
  const flat = Math.abs(delta) < 0.005;
  const up = delta > 0;
  const hue = up ? POSITIVE : NEGATIVE;
  const text = useSpringText(shown, (v) => v.toFixed(digits));
  const [a, b] = flipped ? [to, from] : [from, to];

  return (
    <span className={className} style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 10, minHeight: 44, padding: "0 6px 0 16px", borderRadius: corner(999), background: FILL2, boxShadow: EDGE, overflow: "hidden", fontSize: 15, fontVariantNumeric: "tabular-nums" }}>
      {pulse > 0 && !flat && (
        <motion.span key={pulse} aria-hidden initial={reduce ? false : { opacity: 0.28 }} animate={{ opacity: 0 }} transition={{ duration: 0.9 }} style={{ position: "absolute", inset: 0, background: hue, pointerEvents: "none" }} />
      )}
      <span style={{ position: "relative", opacity: 0.6 }}>1 {a} =</span>
      <motion.b style={{ position: "relative", fontWeight: 700, fontSize: 17 }}>{text}</motion.b>
      <span style={{ position: "relative", fontWeight: 600 }}>{b}</span>
      <span style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 2, height: 28, padding: "0 10px 0 6px", borderRadius: corner(999), background: FILL3, fontSize: 13, fontWeight: 600, color: flat ? undefined : hue, opacity: flat ? 0.6 : 1, transition: "color .25s" }}>
        <motion.span aria-hidden initial={false} animate={{ rotate: up || flat ? 0 : 180, opacity: flat ? 0 : 1, width: flat ? 0 : 16 }} transition={reduce ? { duration: 0 } : SPRING.settle} style={{ display: "grid", overflow: "hidden" }}><Icon name="arrowUp" size={16} strokeWidth={2.4} /></motion.span>
        {Math.abs(delta).toFixed(2)}%
      </span>
      {swappable && (
        <motion.button
          type="button"
          aria-label={`Swap to ${b} per ${a}`}
          onClick={() => setFlipped((f) => !f)}
          onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setKey(true); }}
          onBlur={() => setKey(false)}
          whileTap={{ scale: 0.9 }}
          transition={SPRING.pop}
          style={{ position: "relative", display: "grid", placeItems: "center", width: 32, height: 32, border: 0, borderRadius: corner(999), background: "none", color: "inherit", cursor: "pointer", padding: 0, boxShadow: RING(key) }}
        >
          <motion.span aria-hidden animate={{ rotate: flipped ? 180 : 0 }} transition={reduce ? { duration: 0 } : SPRING.settle} style={{ display: "grid" }}><Icon name="arrowsRightLeft" size={16} /></motion.span>
        </motion.button>
      )}
      <span aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        {`1 ${a} equals ${shown.toFixed(digits)} ${b}${flat ? "" : `, ${up ? "up" : "down"} ${Math.abs(delta).toFixed(2)} percent`}`}
      </span>
    </span>
  );
}
