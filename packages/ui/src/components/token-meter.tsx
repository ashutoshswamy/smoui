import { motion, useReducedMotion } from "motion/react";
import { useSpringText } from "./finance";
import { ACCENT, corner, EDGE, FILL1, FILL3, NEGATIVE, SPRING, WARNING } from "./tokens";

export interface TokenSegment {
  label: string;
  value: number;
}

export interface TokenMeterProps {
  /** Tokens used. Ignored when `segments` is given; the segments are summed. */
  used?: number;
  /** Context window or budget. */
  limit: number;
  /** Split of the usage, largest first reads best (system, history, tools, files). */
  segments?: TokenSegment[];
  /** Share of the limit where the figure turns amber. */
  warnAt?: number;
  /** Title above the bar. */
  label?: string;
  unit?: string;
  className?: string;
}

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const FADE = [1, 0.62, 0.38, 0.22, 0.14];

/** How full a context window or budget is. Segments grow on springs inside one bar, the figure rolls to each new count, and the bar turns amber near the limit and red past it. */
export function TokenMeter({ used = 0, limit, segments, warnAt = 0.8, label = "Context", unit = "tokens", className }: TokenMeterProps) {
  const reduce = useReducedMotion();
  const parts = segments ?? [{ label: "Used", value: used }];
  const total = parts.reduce((s, p) => s + p.value, 0);
  const share = limit > 0 ? total / limit : 0;
  const color = share > 1 ? NEGATIVE : share >= warnAt ? WARNING : ACCENT;
  const left = limit - total;
  const text = useSpringText(total, (v) => compact.format(Math.round(v)));
  const spring = reduce ? { duration: 0 } : SPRING.calm;
  let start = 0;

  return (
    <div className={className} style={{ display: "grid", gap: 12, minWidth: 260, padding: 18, borderRadius: corner(20), background: FILL1, boxShadow: EDGE }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: 14, fontVariantNumeric: "tabular-nums", color: share >= warnAt ? color : undefined, transition: "color .2s" }}>
          <motion.b style={{ fontWeight: 700 }}>{text}</motion.b>
          <span style={{ opacity: 0.55 }}> / {compact.format(limit)} {unit}</span>
        </span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuenow={Math.min(total, limit)}
        aria-valuetext={`${total.toLocaleString("en-US")} of ${limit.toLocaleString("en-US")} ${unit}`}
        style={{ position: "relative", height: 12, borderRadius: corner(6), background: FILL3, overflow: "hidden" }}
      >
        {parts.map((p, i) => {
          const from = Math.min(start / limit, 1);
          const size = Math.max(0, Math.min((start + p.value) / limit, 1) - from);
          start += p.value;
          return (
            <motion.span
              key={p.label}
              aria-hidden
              initial={false}
              animate={{ x: `${from * 100}%` }}
              transition={spring}
              style={{ position: "absolute", inset: 0 }}
            >
              <motion.span
                initial={false}
                animate={{ scaleX: size }}
                transition={spring}
                style={{ display: "block", width: "100%", height: "100%", background: color, opacity: FADE[Math.min(i, FADE.length - 1)], transformOrigin: "left", transition: "background .25s" }}
              />
            </motion.span>
          );
        })}
      </div>
      {segments && (
        <ul style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px", margin: 0, padding: 0, listStyle: "none", fontSize: 13 }}>
          {parts.map((p, i) => (
            <li key={p.label} style={{ display: "flex", alignItems: "center", gap: 6, fontVariantNumeric: "tabular-nums" }}>
              <span aria-hidden style={{ width: 10, height: 10, borderRadius: 3, background: color, opacity: FADE[Math.min(i, FADE.length - 1)] }} />
              <span style={{ opacity: 0.7 }}>{p.label}</span>
              <span style={{ fontWeight: 600 }}>{compact.format(p.value)}</span>
            </li>
          ))}
        </ul>
      )}
      <span aria-live="polite" style={{ fontSize: 13, fontVariantNumeric: "tabular-nums", color: left < 0 ? NEGATIVE : undefined, opacity: left < 0 ? 1 : 0.6 }}>
        {left < 0 ? `${compact.format(-left)} ${unit} over the limit` : `${compact.format(left)} ${unit} left`}
      </span>
    </div>
  );
}
