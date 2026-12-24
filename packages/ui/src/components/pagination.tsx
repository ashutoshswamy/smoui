import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, ON_ACCENT, SPRING } from "./tokens";
import { Paths } from "./icon";
import { useCorner } from "./style-provider";

export interface PaginationProps {
  total: number;
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
  className?: string;
}

/** 1-based page list with ellipses: first, last, and one neighbour either side of the current page. */
function window_(page: number, total: number): (number | "gap-l" | "gap-r")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, page - 1, page, page + 1].filter((p) => p >= 1 && p <= total));
  const out: (number | "gap-l" | "gap-r")[] = [];
  let prev = 0;
  for (const p of [...set].sort((a, b) => a - b)) {
    if (p - prev > 1) out.push(prev === 1 ? "gap-l" : "gap-r");
    out.push(p);
    prev = p;
  }
  return out;
}

/** Page numbers where one accent pill slides to the page you pick. Long lists fold into ellipses that follow the current page. */
export function Pagination({ total, page, defaultPage = 1, onChange, className }: PaginationProps) {
  const cornerOf = useCorner();
  const [inner, setInner] = useState(defaultPage);
  const cur = page ?? inner;
  const id = useId();
  const reduce = useReducedMotion();
  const go = (p: number) => {
    const n = Math.min(total, Math.max(1, p));
    if (n === cur) return;
    setInner(n);
    onChange?.(n);
  };
  const btn = { display: "grid", placeItems: "center", minWidth: 40, height: 40, border: 0, borderRadius: corner(999), background: "none", color: "inherit", font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer", position: "relative", fontVariantNumeric: "tabular-nums" } as const;

  return (
    <nav aria-label="Pagination" className={className}>
      <ul style={{ display: "inline-flex", alignItems: "center", gap: 2, listStyle: "none", margin: 0, padding: 4, borderRadius: corner(999), background: FILL2, boxShadow: EDGE }}>
        <li>
          <motion.button type="button" aria-label="Previous page" disabled={cur === 1} whileTap={{ scale: 0.9 }} transition={SPRING.pop} onClick={() => go(cur - 1)} style={{ ...btn, opacity: cur === 1 ? 0.3 : 1, cursor: cur === 1 ? "default" : "pointer" }}>
            <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: "scaleX(-1)" }}><Paths name="arrowRight" /></svg>
          </motion.button>
        </li>
        {window_(cur, total).map((p) =>
          typeof p === "string" ? (
            <li key={p} aria-hidden style={{ minWidth: 28, textAlign: "center", opacity: 0.45 }}>…</li>
          ) : (
            <li key={p}>
              <motion.button type="button" aria-label={`Page ${p}`} aria-current={p === cur ? "page" : undefined} whileTap={{ scale: 0.92 }} transition={SPRING.pop} onClick={() => go(p)} style={{ ...btn, color: p === cur ? ON_ACCENT : "inherit", transition: "color .2s" }}>
                {p === cur && <motion.span layoutId={`pg-${id}`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(999), background: ACCENT }} />}
                <span style={{ position: "relative" }}>{p}</span>
              </motion.button>
            </li>
          ),
        )}
        <li>
          <motion.button type="button" aria-label="Next page" disabled={cur === total} whileTap={{ scale: 0.9 }} transition={SPRING.pop} onClick={() => go(cur + 1)} style={{ ...btn, opacity: cur === total ? 0.3 : 1, cursor: cur === total ? "default" : "pointer" }}>
            <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><Paths name="arrowRight" /></svg>
          </motion.button>
        </li>
      </ul>
    </nav>
  );
}
