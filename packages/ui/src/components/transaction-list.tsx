import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL1, FILL2, POSITIVE, SPRING } from "./tokens";
import { Avatar } from "./avatar";
import { money } from "./finance";

export interface Transaction {
  id: string;
  merchant: string;
  category: string;
  /** Negative is money out, positive is money in. */
  amount: number;
  /** Day heading this row sits under, in the order the groups first appear. */
  group: string;
  time?: string;
  note?: string;
  pending?: boolean;
}

export interface TransactionListProps {
  items: Transaction[];
  /** ISO currency code. */
  currency?: string;
  className?: string;
}

const signed = (n: number, cur: string) => (n < 0 ? "−" : "+") + money(Math.abs(n), cur);

/** Ledger grouped by day with each day's net on the heading. Money in is green; a row opens on a spring for its details. */
export function TransactionList({ items, currency = "USD", className }: TransactionListProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<string | null>(null);
  const [hot, setHot] = useState<string | null>(null);
  const groups = [...new Set(items.map((t) => t.group))];

  return (
    <div className={className} style={{ display: "grid", gap: 18, width: "100%" }}>
      {groups.map((g) => {
        const rows = items.filter((t) => t.group === g);
        const net = rows.reduce((a, t) => a + t.amount, 0);
        return (
          <section key={g} aria-label={g}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "0 14px 8px", fontSize: 14 }}>
              <h3 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{g}</h3>
              <span style={{ opacity: 0.55, fontVariantNumeric: "tabular-nums" }}>{signed(net, currency)}</span>
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 6, display: "grid", gap: 2, borderRadius: corner(24), background: FILL1, boxShadow: EDGE }}>
              {rows.map((t) => {
                const on = open === t.id;
                const details = [["Category", t.category], t.time && ["Time", t.time], ["Status", t.pending ? "Pending" : "Settled"], t.note && ["Note", t.note]].filter(Boolean) as string[][];
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      aria-expanded={on}
                      onClick={() => setOpen(on ? null : t.id)}
                      onPointerEnter={() => setHot(t.id)}
                      onPointerLeave={() => setHot(null)}
                      onFocus={() => setHot(t.id)}
                      onBlur={() => setHot(null)}
                      style={{ display: "grid", gridTemplateColumns: "auto minmax(0, 1fr) auto", alignItems: "center", gap: 14, width: "100%", padding: "10px 12px", border: 0, borderRadius: corner(18), background: hot === t.id || on ? FILL2 : "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer", transition: "background .15s" }}
                    >
                      <Avatar name={t.merchant} size={40} />
                      <span style={{ minWidth: 0 }}>
                        <span style={{ display: "block", fontWeight: 600, fontSize: 15, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.merchant}</span>
                        <span style={{ display: "block", fontSize: 13, opacity: 0.6 }}>{t.category}</span>
                      </span>
                      <span style={{ display: "grid", justifyItems: "end", gap: 2, opacity: t.pending ? 0.6 : 1 }}>
                        <span style={{ fontWeight: 600, fontSize: 15, fontVariantNumeric: "tabular-nums", color: t.amount > 0 ? POSITIVE : undefined }}>{signed(t.amount, currency)}</span>
                        {t.pending && <span style={{ fontSize: 12 }}>Pending</span>}
                      </span>
                    </button>
                    <motion.div
                      initial={false}
                      animate={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                      transition={reduce ? { duration: 0 } : SPRING.soft}
                      style={{ display: "grid" }}
                    >
                      <div style={{ overflow: "hidden", minHeight: 0 }} aria-hidden={!on}>
                        <dl style={{ display: "grid", gridTemplateColumns: "auto minmax(0, 1fr)", gap: "6px 18px", margin: 0, padding: "6px 14px 14px 66px", fontSize: 13 }}>
                          {details.map(([k, v]) => (
                            <div key={k} style={{ display: "contents" }}>
                              <dt style={{ opacity: 0.55 }}>{k}</dt>
                              <dd style={{ margin: 0 }}>{v}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </motion.div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
