import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL1, FILL2 } from "./tokens";
import { ICONS } from "./icons";
import { useStretch } from "./stretch";
import { useTransform } from "motion/react";

export interface PlanCompareProps {
  /** Column headings. */
  plans: string[];
  /** One row per feature; a value per plan: true, false or text. */
  rows: { feature: string; values: (boolean | string)[] }[];
  /** Column that holds the highlight until you point at another. */
  featured?: number;
  className?: string;
}

const COLS = (n: number) => `minmax(0, 1.25fr) repeat(${n}, minmax(0, 1fr))`;

/** Feature comparison table. One column highlight stretches to the column you point at; rows and ticks cascade in as it scrolls into view. */
export function PlanCompare({ plans, rows, featured = 1, className }: PlanCompareProps) {
  const ref = useRef<HTMLDivElement>(null);
  const heads = useRef<(HTMLElement | null)[]>([]);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [col, setCol] = useState(featured);
  const hx = useStretch();
  const [ready, setReady] = useState(false);
  const seen = useRef(false);
  const w = useTransform([hx.a, hx.b], ([a, b]: number[]) => b - a);

  const place = useCallback((snap: boolean) => {
    const el = heads.current[col];
    if (!el) return;
    if (snap) hx.reset();
    hx.to(el.offsetLeft, el.offsetLeft + el.offsetWidth);
    seen.current = true;
    setReady(true);
  }, [col]); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => place(!seen.current), [place]);
  useEffect(() => {
    const ro = new ResizeObserver(() => place(true));
    if (ref.current) ro.observe(ref.current);
    document.fonts?.ready.then(() => place(true));
    return () => ro.disconnect();
  }, [place]);

  const cell = (v: boolean | string, i: number) =>
    typeof v === "string" ? <span style={{ fontSize: 13, lineHeight: 1.2, textAlign: "center", overflowWrap: "anywhere" }}>{v}</span> : v ? (
      <svg aria-label="Included" role="img" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <motion.path d={ICONS.check[0].d} initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: inView ? 1 : 0 }} transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }} />
      </svg>
    ) : <span aria-label="Not included" role="img" style={{ width: 10, height: 2, borderRadius: 1, background: "currentColor", opacity: 0.25 }} />;

  return (
    <div ref={ref} className={className} onPointerLeave={() => setCol(featured)} style={{ position: "relative", width: "100%", maxWidth: 460, borderRadius: corner(24), background: FILL1, boxShadow: EDGE, padding: "10px 0" }} role="table" aria-label="Plan comparison">
      <motion.span aria-hidden style={{ position: "absolute", left: 0, top: 6, bottom: 6, borderRadius: corner(18), background: FILL2, pointerEvents: "none", x: hx.a, width: w, opacity: ready ? 1 : 0 }} />
      <div role="row" style={{ position: "relative", display: "grid", gridTemplateColumns: COLS(plans.length), alignItems: "center", padding: "6px 12px", fontSize: 13, fontWeight: 600 }}>
        <span role="columnheader" aria-label="Feature" />
        {plans.map((p, i) => (
          <span key={p} role="columnheader" ref={(el) => { heads.current[i] = el; }} onPointerEnter={() => setCol(i)} style={{ textAlign: "center", padding: "10px 4px", opacity: col === i ? 1 : 0.6, transition: "opacity .2s" }}>{p}</span>
        ))}
      </div>
      {rows.map((r, ri) => (
        <motion.div
          key={r.feature}
          role="row"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 8 }}
          transition={{ type: "spring", stiffness: 300, damping: 28, delay: ri * 0.05 }}
          style={{ position: "relative", display: "grid", gridTemplateColumns: COLS(plans.length), alignItems: "center", gap: 2, padding: "0 12px", minHeight: 40, fontSize: 13 }}
        >
          <span role="rowheader" style={{ opacity: 0.8, paddingRight: 6, lineHeight: 1.25 }}>{r.feature}</span>
          {r.values.map((v, i) => (
            <span key={i} role="cell" onPointerEnter={() => setCol(i)} style={{ display: "grid", placeItems: "center", minHeight: 40 }}>{cell(v, ri)}</span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
