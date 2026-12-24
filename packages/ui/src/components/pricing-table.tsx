import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { corner, FILL2, INVERSE, LIFT, ON_INVERSE, SPRING } from "./tokens";
import { useStretch } from "./stretch";
import { PillNav } from "./pill-nav";
import { RollingNumber } from "./rolling-number";
import { Paths } from "./icon";
import { ICONS } from "./icons";

export interface PricingPlan {
  name: string;
  description?: string;
  /** Price per month when billed monthly. */
  monthly: number;
  /** Price per month when billed yearly. Defaults to `monthly`. */
  yearly?: number;
  features: string[];
  cta?: string;
  onSelect?: () => void;
}

export interface PricingTableProps {
  plans: PricingPlan[];
  /** Plan that holds the highlight until you hover another. */
  featured?: number;
  currency?: string;
  className?: string;
}

/** Plans in a row with a monthly/yearly switch. Prices roll to their new value; one inverse highlight stretches between plans as you hover. */
export function PricingTable({ plans, featured = 0, currency = "$", className }: PricingTableProps) {
  const [yearly, setYearly] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const active = hover ?? featured;
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const hx = useStretch();
  const hy = useStretch();
  const [ready, setReady] = useState(false);
  const seen = useRef(false);
  const w = useTransform([hx.a, hx.b], ([a, b]: number[]) => b - a);
  const h = useTransform([hy.a, hy.b], ([a, b]: number[]) => b - a);

  const place = useCallback(
    (snap: boolean) => {
      const el = cards.current[active];
      if (!el) return;
      if (snap) {
        hx.reset();
        hy.reset();
      }
      hx.to(el.offsetLeft, el.offsetLeft + el.offsetWidth);
      hy.to(el.offsetTop, el.offsetTop + el.offsetHeight);
      seen.current = true;
      setReady(true);
    },
    [active], // eslint-disable-line react-hooks/exhaustive-deps
  );
  useLayoutEffect(() => place(!seen.current), [place]);
  useEffect(() => {
    const snap = () => place(true);
    const ro = new ResizeObserver(snap);
    if (box.current) ro.observe(box.current);
    document.fonts?.ready.then(snap);
    return () => ro.disconnect();
  }, [place]);

  return (
    <div className={className} style={{ display: "grid", gap: 20, justifyItems: "center", width: "100%" }}>
      <PillNav
        items={[{ id: "monthly", label: "Monthly" }, { id: "yearly", label: "Yearly" }]}
        onChange={(id) => setYearly(id === "yearly")}
      />
      <div
        ref={box}
        onPointerLeave={() => setHover(null)}
        style={{ position: "relative", width: "100%", display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fit, minmax(128px, 1fr))" }}
      >
        <motion.span
          aria-hidden
          style={{
            position: "absolute", left: 0, top: 0, borderRadius: corner(20), background: INVERSE, pointerEvents: "none",
            x: hx.a, y: hy.a, width: w, height: h, opacity: ready ? 1 : 0,
          }}
        />
        {plans.map((p, i) => {
          const on = i === active;
          const price = yearly ? (p.yearly ?? p.monthly) : p.monthly;
          return (
            <article
              key={p.name}
              ref={(el) => { cards.current[i] = el; }}
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              style={{
                position: "relative", display: "flex", flexDirection: "column", gap: 14, padding: 14, borderRadius: corner(20),
                background: on ? "transparent" : FILL2, color: on ? ON_INVERSE : "inherit",
                transition: "color .25s, background .25s",
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>{p.name}</h3>
                {p.description && <p style={{ margin: "2px 0 0", fontSize: 13, opacity: 0.65 }}>{p.description}</p>}
              </div>
              <p
                style={{ margin: 0, display: "flex", alignItems: "baseline", gap: 2, fontSize: 36, fontWeight: 600, letterSpacing: "-0.03em" }}
                aria-label={`${currency}${price} per month, billed ${yearly ? "yearly" : "monthly"}`}
              >
                <span aria-hidden>{currency}</span>
                <RollingNumber value={price} />
                <span aria-hidden style={{ fontSize: 13, fontWeight: 400, letterSpacing: 0, opacity: 0.6, marginLeft: 4 }}>/mo</span>
              </p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 8, fontSize: 13 }}>
                {p.features.map((f) => (
                  <li key={f} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
                      <Paths name="check" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <motion.button
                type="button"
                onClick={p.onSelect}
                whileTap={{ scale: 0.96 }}
                transition={SPRING.pop}
                style={{
                  marginTop: "auto", height: 40, border: 0, borderRadius: corner(12), font: "inherit", fontSize: 14, fontWeight: 500, cursor: "pointer",
                  background: on ? ON_INVERSE : INVERSE, boxShadow: LIFT, color: on ? INVERSE : ON_INVERSE,
                  transition: reduce ? undefined : "background .25s, color .25s",
                }}
              >
                {p.cta ?? "Choose"}
              </motion.button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
