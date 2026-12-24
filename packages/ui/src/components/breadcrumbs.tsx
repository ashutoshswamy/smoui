import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { corner, FILL2, FILL3, SPRING } from "./tokens";

export interface Crumb {
  label: string;
  href?: string;
}
export interface BreadcrumbsProps {
  items: Crumb[];
  className?: string;
}

/** Trail that folds its middle into an ellipsis. Press it and the hidden crumbs spring out in order. */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const fold = items.length > 3 && !open;
  const shown = fold ? [items[0], null, items[items.length - 1]] : items;

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 4, listStyle: "none", margin: 0, padding: 0, fontSize: 14 }}>
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((c, i) => {
            const last = i === shown.length - 1;
            const key = c ? c.label : "fold";
            return (
              <motion.li
                key={key}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, x: -10, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.9 }}
                transition={{ ...SPRING.soft, delay: open && !reduce ? Math.max(0, i - 1) * 0.04 : 0 }}
                style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
              >
                {c ? (
                  <a
                    href={c.href ?? "#"}
                    aria-current={last ? "page" : undefined}
                    onClick={(e) => !c.href && e.preventDefault()}
                    style={{ padding: "6px 10px", borderRadius: corner(999), color: "inherit", textDecoration: "none", fontWeight: last ? 600 : 400, opacity: last ? 1 : 0.6, background: last ? FILL2 : "transparent", transition: "opacity .2s" }}
                  >
                    {c.label}
                  </a>
                ) : (
                  <button type="button" aria-label={`Show ${items.length - 2} more`} onClick={() => setOpen(true)} style={{ border: 0, background: FILL3, color: "inherit", font: "inherit", padding: "6px 12px", borderRadius: corner(999), cursor: "pointer", lineHeight: 1 }}>
                    …
                  </button>
                )}
                {!last && <span aria-hidden style={{ opacity: 0.35 }}>/</span>}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>
    </nav>
  );
}
