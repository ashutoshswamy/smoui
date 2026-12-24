import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Counter } from "./counter";
import { Stars } from "./stars";
import { ACCENT, corner, EDGE, FILL1, FILL2, FILL3, SPRING, tone } from "./tokens";

export interface RatingSummaryProps {
  /** Individual ratings, from 1 to 5. */
  ratings: number[];
  /** Makes each row a button. Called with the star level chosen, or null when it is cleared. */
  onFilter?: (stars: number | null) => void;
  className?: string;
}

/** The average, the spread, and a way into the reviews. The score counts up, the bars fill row by row, and when you pass `onFilter` each row filters to that star level and pressing it again lets go. */
export function RatingSummary({ ratings, onFilter, className }: RatingSummaryProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [on, setOn] = useState<number | null>(null);
  const [hot, setHot] = useState<number | null>(null);
  const valid = ratings.filter((n) => Number.isFinite(n) && n >= 1 && n <= 5);
  const total = valid.length;
  const average = total ? valid.reduce((sum, n) => sum + n, 0) / total : 0;
  const counts = [5, 4, 3, 2, 1].map((n) => valid.filter((r) => Math.round(r) === n).length);
  const top = Math.max(1, ...counts);
  const toggle = (n: number) => { const next = on === n ? null : n; setOn(next); onFilter?.(next); };
  return (
    <section ref={ref} className={className} aria-label="Rating summary" style={{ padding: 22, borderRadius: corner(28), background: FILL1, boxShadow: EDGE, width: "100%", maxWidth: 380 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <strong style={{ fontSize: 56, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.05em", fontVariantNumeric: "tabular-nums" }}><Counter to={average} decimals={1} tabular={false} /></strong>
        <div style={{ display: "grid", gap: 6 }}>
          <span role="img" aria-label={`${average.toFixed(1)} out of 5`}><Stars score={average} size={20} /></span>
          <span style={{ fontSize: 13, opacity: 0.62 }}>Based on {total.toLocaleString()} {total === 1 ? "review" : "reviews"}</span>
        </div>
      </div>
      <div style={{ display: "grid", gap: 4, marginTop: 20 }}>
        {counts.map((count, index) => {
          const n = 5 - index, share = total ? count / total : 0, dim = (on !== null && on !== n) || (hot !== null && hot !== n && on === null);
          const row = (
            <>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 13, fontWeight: on === n ? 700 : 500 }}>{n}</span>
              <span aria-hidden style={{ position: "relative", height: 10, borderRadius: 99, background: FILL2, overflow: "hidden" }}>
                <motion.span initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: inView || reduce ? Math.max(count ? 0.02 : 0, count / top) : 0 }} transition={reduce ? { duration: 0 } : { ...SPRING.calm, delay: 0.1 + index * 0.07 }} style={{ position: "absolute", inset: 0, borderRadius: corner(999), background: on === n || hot === n ? ACCENT : tone(70), transformOrigin: "left", transition: "background .2s" }} />
              </span>
              <span style={{ textAlign: "right", fontSize: 12.5, fontVariantNumeric: "tabular-nums", opacity: 0.7 }}>{hot === n ? `${Math.round(share * 100)}%` : count}</span>
            </>
          );
          const style = { display: "grid", gridTemplateColumns: "16px 1fr 36px", alignItems: "center", gap: 12, padding: "6px 10px", margin: "0 -10px", borderRadius: corner(12), opacity: dim ? 0.45 : 1, transition: "opacity .18s, background .18s", background: on === n ? FILL3 : "transparent", width: "calc(100% + 20px)", border: 0, color: "inherit", font: "inherit", textAlign: "left" } as const;
          return onFilter
            ? <button key={n} type="button" aria-pressed={on === n} aria-label={`${n} stars: ${count} reviews`} onClick={() => toggle(n)} onPointerEnter={() => setHot(n)} onPointerLeave={() => setHot(null)} style={{ ...style, cursor: "pointer" }}>{row}</button>
            : <div key={n} aria-label={`${n} stars: ${count} reviews`} onPointerEnter={() => setHot(n)} onPointerLeave={() => setHot(null)} style={style}>{row}</div>;
        })}
      </div>
    </section>
  );
}
