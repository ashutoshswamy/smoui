import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, FILL3, INVERSE, ON_INVERSE, SPRING, tone } from "./tokens";
import { money } from "./finance";
import { AddButton } from "./add-button";
import { RollText } from "./player";

export interface CartItem {
  id: string;
  name: string;
  /** Pack size or note under the name. */
  detail?: string;
  price: number;
  max?: number;
}

export interface CartSummaryProps {
  items: CartItem[];
  /** Starting quantities by item id. */
  defaultQuantities?: Record<string, number>;
  currency?: string;
  onCheckout?: (quantities: Record<string, number>) => void;
  className?: string;
}

/** A small basket. Each row opens its Add button into a stepper, the subtotal rolls digit by digit up or down with every change, and Checkout stays disabled until something is in. */
export function CartSummary({ items, defaultQuantities = {}, currency = "USD", onCheckout, className }: CartSummaryProps) {
  const [q, setQ] = useState(defaultQuantities);
  const count = items.reduce((s, i) => s + (q[i.id] ?? 0), 0);
  const total = items.reduce((s, i) => s + (q[i.id] ?? 0) * i.price, 0);
  const last = useRef(total);
  const dir: 1 | -1 = total >= last.current ? 1 : -1;
  last.current = total;

  return (
    <section aria-label="Cart" className={className} style={{ width: "100%", maxWidth: 400, borderRadius: corner(28), background: FILL2, boxShadow: EDGE }}>
      <ul style={{ listStyle: "none", margin: 0, padding: "8px 16px" }}>
        {items.map((it, n) => (
          <li key={it.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderTop: n ? `1px solid ${FILL3}` : 0 }}>
            <span aria-hidden style={{ display: "grid", placeItems: "center", width: 44, height: 44, flexShrink: 0, borderRadius: corner(14), background: tone(16), color: ACCENT, fontWeight: 700, fontSize: 18 }}>{it.name[0]}</span>
            <span style={{ minWidth: 0, flex: 1 }}>
              <span style={{ display: "block", fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.name}</span>
              <span style={{ display: "block", fontSize: 12, opacity: 0.65, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{money(it.price, currency, 2)}{it.detail ? ` ${it.detail}` : ""}</span>
            </span>
            <AddButton name={it.name} max={it.max} quantity={q[it.id] ?? 0} onQuantityChange={(n) => setQ((c) => ({ ...c, [it.id]: n }))} />
          </li>
        ))}
      </ul>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "14px 20px 18px", borderTop: `1px solid ${FILL3}` }}>
        <div aria-live="polite">
          <p style={{ margin: 0, fontSize: 12, opacity: 0.65 }}>{count ? `Subtotal, ${count} ${count === 1 ? "item" : "items"}` : "Your cart is empty"}</p>
          <p style={{ margin: "2px 0 0", fontSize: 20, fontWeight: 700 }}><span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{money(total, currency, 2)}</span><RollText text={money(total, currency, 2)} dir={dir} /></p>
        </div>
        <motion.button type="button" disabled={!count} whileTap={count ? { scale: 0.96 } : undefined} transition={SPRING.pop} onClick={() => onCheckout?.(q)} style={{ border: 0, borderRadius: corner(999), padding: "11px 20px", font: "inherit", fontSize: 14, fontWeight: 600, cursor: count ? "pointer" : "not-allowed", background: count ? INVERSE : FILL3, color: count ? ON_INVERSE : "inherit", opacity: count ? 1 : 0.5, transition: "background-color .2s, opacity .2s" }}>Checkout</motion.button>
      </div>
    </section>
  );
}
