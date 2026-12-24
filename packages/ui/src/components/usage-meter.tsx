import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { ACCENT, corner, EDGE, FILL2, LIFT, NEGATIVE, SPRING, SURFACE, tone } from "./tokens";

export interface UsagePart {
  label: string;
  value: number;
}

export interface UsageMeterProps {
  label: string;
  used: number;
  limit: number;
  /** Shown after numbers, e.g. " GB" or " seats". */
  unit?: string;
  /** Split `used` by source; values should add up to `used`. */
  breakdown?: UsagePart[];
  /** Button text when near or over the limit. */
  upgrade?: string;
  href?: string;
  className?: string;
}

const TONES = [100, 62, 36, 20];

/** Usage against a plan limit. The bar fills on a spring and splits by source; it turns red past the limit and the remainder reads out in plain words. */
export function UsageMeter({ label, used, limit, unit = "", breakdown, upgrade = "Upgrade plan", href = "#", className }: UsageMeterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const pct = used / limit, over = used > limit, warn = !over && pct >= 0.8;
  const parts = breakdown && breakdown.length ? breakdown : [{ label, value: used }];
  const scale = Math.max(limit, used);
  const left = Math.max(0, limit - used);
  const note = over ? `${(used - limit).toLocaleString("en-US")}${unit} over your limit` : warn ? `Only ${left.toLocaleString("en-US")}${unit} left` : `${left.toLocaleString("en-US")}${unit} left`;

  return (
    <div ref={ref} className={className} style={{ width: "100%", borderRadius: corner(24), background: SURFACE, boxShadow: EDGE, padding: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: 13, fontVariantNumeric: "tabular-nums", opacity: 0.7 }}><b style={{ opacity: 1, color: over ? NEGATIVE : undefined }}>{used.toLocaleString("en-US")}</b> / {limit.toLocaleString("en-US")}{unit}</span>
      </div>
      <div onPointerLeave={() => setHover(null)} role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={limit} aria-valuenow={used} style={{ position: "relative", height: 14, borderRadius: corner(7), background: FILL2 }}>
        <div style={{ display: "flex", gap: 2, height: "100%", width: `${(Math.min(used, scale) / scale) * 100}%`, borderRadius: corner(7), overflow: "hidden" }}>
          {parts.map((p, i) => (
            <motion.span
              key={p.label} tabIndex={breakdown ? 0 : -1} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
              initial={reduce ? false : { flexGrow: 0 }} animate={{ flexGrow: inView ? p.value : 0, opacity: hover === null || hover === i ? 1 : 0.35 }}
              transition={{ flexGrow: { ...SPRING.settle, delay: i * 0.08 }, opacity: { duration: 0.2 } }}
              style={{ flexBasis: 0, minWidth: 0, background: over ? NEGATIVE : tone(parts.length > 1 ? TONES[i % TONES.length] : 100), outline: "none" }}
            />
          ))}
        </div>
        {over && <span aria-hidden style={{ position: "absolute", top: -3, bottom: -3, left: `${(limit / scale) * 100}%`, width: 3, marginLeft: -1.5, borderRadius: 2, background: "currentColor" }} />}
      </div>
      {breakdown && breakdown.length > 1 && (
        <ul style={{ margin: "12px 0 0", padding: 0, listStyle: "none", display: "flex", gap: 14, flexWrap: "wrap", fontSize: 12.5 }}>
          {breakdown.map((p, i) => (
            <li key={p.label} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)} style={{ display: "flex", alignItems: "center", gap: 6, opacity: hover === null || hover === i ? 0.85 : 0.4, transition: "opacity .2s" }}>
              <i aria-hidden style={{ width: 9, height: 9, borderRadius: 3, background: over ? NEGATIVE : tone(TONES[i % TONES.length]) }} />{p.label} <span style={{ opacity: 0.6, fontVariantNumeric: "tabular-nums" }}>{p.value.toLocaleString("en-US")}{unit}</span>
            </li>
          ))}
        </ul>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, gap: 10 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: over ? NEGATIVE : undefined, opacity: over ? 1 : 0.7 }}>
          {(over || warn) && <Icon name="exclamation" size={16} />}{note}
        </span>
        {(over || warn) && <motion.a href={href} initial={reduce ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} whileTap={{ scale: 0.95 }} transition={SPRING.pop} style={{ padding: "8px 14px", borderRadius: 999, background: over ? NEGATIVE : ACCENT, boxShadow: LIFT, color: "var(--smoui-on-accent, Canvas)", fontSize: 13, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}>{upgrade}</motion.a>}
      </div>
    </div>
  );
}
