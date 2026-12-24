import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { corner, EDGE, FILL1, NEGATIVE, POSITIVE, SPRING } from "./tokens";
import { Paths } from "./icon";
import { money } from "./finance";
import { smooth, useWidth } from "./size";

export interface Quote {
  symbol: string;
  name: string;
  price: number;
  /** Price at the open. The change is measured from here. */
  open: number;
  /** Earlier prices for the trend line. It grows as `price` changes. */
  history?: number[];
}

export interface StockTickerProps {
  items: Quote[];
  /** ISO currency code. */
  currency?: string;
  className?: string;
}

const SW = 72, SH = 28;

function Row({ q, currency, wide }: { q: Quote; currency: string; wide: boolean }) {
  const [trail, setTrail] = useState(q.history ?? [q.open, q.price]);
  const [flash, setFlash] = useState({ n: 0, up: true });
  const last = useRef(q.price);
  useEffect(() => {
    if (q.price === last.current) return;
    setFlash((f) => ({ n: f.n + 1, up: q.price > last.current }));
    setTrail((t) => [...t.slice(-23), q.price]);
    last.current = q.price;
  }, [q.price]);

  const pct = ((q.price - q.open) / q.open) * 100;
  const c = pct >= 0 ? POSITIVE : NEGATIVE;
  const lo = Math.min(...trail), span = Math.max(...trail) - lo || 1;
  const pts = trail.map((v, i) => [2 + (i * (SW - 4)) / Math.max(1, trail.length - 1), 3 + (1 - (v - lo) / span) * (SH - 6)] as [number, number]);

  return (
    <li style={{ position: "relative", display: "grid", gridTemplateColumns: wide ? "minmax(0, 1fr) 72px 104px" : "minmax(0, 1fr) 104px", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: corner(18) }}>
      {flash.n > 0 && (
        <motion.span key={flash.n} aria-hidden initial={{ opacity: 0.22 }} animate={{ opacity: 0 }} transition={{ duration: 1 }} style={{ position: "absolute", inset: 0, borderRadius: corner(18), background: flash.up ? POSITIVE : NEGATIVE, pointerEvents: "none" }} />
      )}
      <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
        <span aria-hidden style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: corner(12), background: FILL1, fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{q.symbol.slice(0, 2)}</span>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 15 }}>{q.symbol}</div>
          <div style={{ fontSize: 13, opacity: 0.6, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{q.name}</div>
        </div>
      </div>
      {wide && (
        <svg aria-hidden width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`} style={{ display: "block", color: c, transition: "color .3s" }}>
          <path d={smooth(pts, 3, SH - 3)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      <div style={{ display: "grid", justifyItems: "end", gap: 3 }}>
        <span style={{ fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums" }}>{money(q.price, currency)}</span>
        <span aria-label={`${pct >= 0 ? "Up" : "Down"} ${Math.abs(pct).toFixed(2)} percent`} style={{ display: "inline-flex", alignItems: "center", gap: 3, height: 20, padding: "0 7px 0 5px", borderRadius: 999, fontSize: 12, fontWeight: 600, fontVariantNumeric: "tabular-nums", color: c, background: `color-mix(in srgb, ${c} 14%, transparent)`, transition: "color .3s, background .3s" }}>
          <motion.svg aria-hidden width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" animate={{ rotate: pct >= 0 ? 0 : 180 }} transition={SPRING.pop}>
            <Paths name="arrowUp" />
          </motion.svg>
          {Math.abs(pct).toFixed(2)}%
        </span>
      </div>
    </li>
  );
}

/** Watchlist. When a price changes its row washes green or red and fades, the trend line extends, and the change pill turns with its sign. Feed it new `price`s as they arrive. */
export function StockTicker({ items, currency = "USD", className }: StockTickerProps) {
  const [box, w] = useWidth<HTMLUListElement>();
  return (
    <ul ref={box} className={className} aria-label="Watchlist" style={{ listStyle: "none", margin: 0, padding: 6, display: "grid", gap: 2, width: "100%", borderRadius: corner(24), background: FILL1, boxShadow: EDGE }}>
      {items.map((q) => <Row key={q.symbol} q={q} currency={currency} wide={w > 400} />)}
    </ul>
  );
}
