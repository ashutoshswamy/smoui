import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL1, FILL2, FILL3, INVERSE, NEGATIVE, ON_INVERSE, SPRING } from "./tokens";
import { money } from "./finance";

export interface AmountInputProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Spendable limit. Going past it shakes the figure and turns it red; typing is never blocked. */
  max?: number;
  /** ISO currency code. */
  currency?: string;
  /** Chips that add to the amount. */
  quick?: number[];
  /** Accessible name. */
  label: string;
  className?: string;
}

const group = (int: string) => int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const textOf = (n: number) => (n ? group(String(Math.floor(n))) + (n % 1 ? "." + n.toFixed(2).split(".")[1].replace(/0$/, "") : "") : "");
const numOf = (t: string) => parseFloat(t.replace(/,/g, "")) || 0;
// ponytail: step-down by length, not measured text. Swap for a ResizeObserver fit if fonts vary a lot.
const sizeFor = (len: number) => (len > 11 ? 36 : len > 8 ? 44 : len > 6 ? 52 : 64);
const ring = (_on: boolean) => EDGE;

/** Big amount field. Digits group as you type, a meter tracks your limit, the figure shakes and reddens past it, and chips add or fill the max. */
export function AmountInput({ value, defaultValue = 0, onChange, max, currency = "USD", quick = [10, 50, 100], label, className }: AmountInputProps) {
  const reduce = useReducedMotion();
  const note = useId();
  const [text, setText] = useState(textOf(defaultValue));
  const [focus, setFocus] = useState(false);
  const [key, setKey] = useState<string | null>(null); // chip showing a keyboard focus ring
  const n = numOf(text);
  const over = max !== undefined && n > max;
  const atMax = max !== undefined && n === max && n > 0;
  const sym = new Intl.NumberFormat("en-US", { style: "currency", currency }).formatToParts(0).find((p) => p.type === "currency")?.value ?? "$";
  const size = sizeFor(text.length);
  const used = max ? Math.min(n / max, 1) : 0;

  useEffect(() => { if (value !== undefined && value !== numOf(text)) setText(textOf(value)); }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (t: string) => { setText(t); onChange?.(numOf(t)); };
  const type = (raw: string) => {
    const [i, ...rest] = raw.replace(/[^\d.]/g, "").split(".");
    const int = i.replace(/^0+(?=\d)/, "").slice(0, 9);
    set(group(int) + (rest.length ? "." + rest.join("").slice(0, 2) : ""));
  };
  const add = (q: number) => set(textOf(Math.round((n + q) * 100) / 100));

  const chip = (id: string, bg: string, fg = "inherit") => ({
    flex: "1 1 0", minWidth: 64, height: 40, padding: "0 14px", border: 0, borderRadius: corner(14), background: bg, color: fg, font: "inherit", fontSize: 14, fontWeight: 600, fontVariantNumeric: "tabular-nums", cursor: "pointer", boxShadow: ring(key === id),
  } as const);
  const kb = (id: string) => ({
    onFocus: (e: React.FocusEvent<HTMLButtonElement>) => { if (e.currentTarget.matches(":focus-visible")) setKey(id); },
    onBlur: () => setKey(null),
  });

  return (
    <div className={className} style={{ display: "grid", gap: 14, width: "100%", maxWidth: 380 }}>
      <motion.label
        animate={over && !reduce ? { x: [0, -8, 7, -5, 3, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        style={{ display: "grid", gap: 14, padding: "22px 20px 18px", borderRadius: corner(24), background: focus ? FILL2 : FILL1, boxShadow: ring(focus), color: over ? NEGATIVE : "inherit", transition: "color .2s, background .2s, box-shadow .15s", cursor: "text" }}
      >
        <span style={{ fontSize: 13, fontWeight: 500, opacity: 0.6, color: "inherit" }}>{label}</span>
        <span style={{ display: "flex", alignItems: "baseline", gap: 6, minWidth: 0 }}>
          <span aria-hidden style={{ fontSize: size * 0.6, fontWeight: 500, letterSpacing: "-0.02em", opacity: n ? 0.45 : 0.25, transition: "opacity .2s" }}>{sym}</span>
          <input
            aria-label={label}
            aria-invalid={over || undefined}
            aria-describedby={note}
            inputMode="decimal"
            autoComplete="off"
            placeholder="0"
            value={text}
            onChange={(e) => type(e.target.value)}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            style={{ flex: 1, minWidth: 0, border: 0, outline: "none", background: "transparent", color: "inherit", caretColor: over ? NEGATIVE : ACCENT, font: "inherit", fontSize: size, fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.035em", fontVariantNumeric: "tabular-nums", padding: 0 }}
          />
          <span style={{ fontSize: 13, fontWeight: 600, opacity: 0.4 }}>{currency}</span>
        </span>
        {max !== undefined && (
          <span aria-hidden style={{ display: "block", height: 4, borderRadius: 2, background: FILL3, overflow: "hidden" }}>
            <motion.span
              animate={{ scaleX: used }}
              transition={reduce ? { duration: 0 } : SPRING.calm}
              style={{ display: "block", height: "100%", borderRadius: 2, background: over ? NEGATIVE : ACCENT, transformOrigin: "left" }}
            />
          </span>
        )}
        <span id={note} aria-live="polite" style={{ fontSize: 13, minHeight: 18, fontVariantNumeric: "tabular-nums", opacity: over ? 1 : 0.6 }}>
          {max === undefined ? "" : over ? `${money(n - max, currency)} over your balance` : `${money(max - n, currency)} left of ${money(max, currency)}`}
        </span>
      </motion.label>
      <div style={{ display: "flex", gap: 8 }}>
        {quick.map((q) => (
          <motion.button key={q} type="button" whileTap={{ scale: 0.95 }} transition={SPRING.pop} onClick={() => add(q)} {...kb(`q${q}`)} style={chip(`q${q}`, FILL2)}>+{money(q, currency, 0)}</motion.button>
        ))}
        {max !== undefined && (
          <motion.button type="button" aria-pressed={atMax} whileTap={{ scale: 0.95 }} transition={SPRING.pop} onClick={() => set(textOf(max))} {...kb("max")} style={chip("max", atMax ? INVERSE : FILL3, atMax ? ON_INVERSE : "inherit")}>Max</motion.button>
        )}
      </div>
    </div>
  );
}
