import type { ReactNode } from "react";
import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ACCENT, corner, EDGE, FILL2, INVERSE, ON_ACCENT, RING, SPRING } from "./tokens";
import { useCorner } from "./style-provider";

export interface TabBarItem {
  id: string;
  label: string;
  /** Any 22px-ish icon. Uses currentColor. */
  icon: ReactNode;
  /** A number shows a count, true shows a plain mark. Cleared by leaving it out. */
  badge?: number | boolean;
}
export interface TabBarProps {
  items: TabBarItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Accessible name of the bar. */
  label?: string;
  className?: string;
}

/** Icon bar where the active tab grows to reveal its label and its icon pops. Arrow keys, Home and End move between tabs, badges bounce in, and the bar never gets wider than it needs to be. */
export function TabBar({ items, value, defaultValue, onChange, label = "Tabs", className }: TabBarProps) {
  const cornerOf = useCorner();
  const [inner, setInner] = useState(defaultValue ?? items[0]?.id);
  const active = value ?? inner;
  const [key, setKey] = useState<string | null>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const reduce = useReducedMotion();
  const pick = (to: string) => { if (value === undefined) setInner(to); onChange?.(to); };

  return (
    <nav aria-label={label} className={className} style={{ display: "inline-flex" }}>
      <ul style={{ display: "flex", gap: 4, listStyle: "none", margin: 0, padding: 6, borderRadius: corner(999), background: FILL2, boxShadow: EDGE }}>
        {items.map((it, i) => {
          const on = it.id === active;
          return (
            <li key={it.id} style={{ display: "flex" }}>
              <motion.button
                ref={(el) => { refs.current[i] = el; }}
                type="button"
                layout={!reduce}
                aria-label={it.badge ? `${it.label}${typeof it.badge === "number" ? `, ${it.badge} new` : ", new"}` : it.label}
                aria-current={on ? "page" : undefined}
                tabIndex={on ? 0 : -1}
                whileTap={{ scale: 0.94 }}
                onClick={() => pick(it.id)}
                onKeyDown={(e) => {
                  const to = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : -1;
                  if (to < 0) return;
                  e.preventDefault();
                  const next = (to + items.length) % items.length;
                  refs.current[next]?.focus();
                  pick(items[next].id);
                }}
                onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setKey(it.id); }}
                onBlur={() => setKey(null)}
                transition={SPRING.soft}
                style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 8, height: 44, padding: "0 13px", border: 0, borderRadius: cornerOf(999), background: "none", color: on ? ON_ACCENT : "inherit", font: "inherit", fontSize: 14, fontWeight: 600, cursor: "pointer", opacity: on ? 1 : 0.65, boxShadow: RING(key === it.id), transition: "color .2s, opacity .2s" }}
              >
                {on && <motion.span layoutId={`tb-${id}`} aria-hidden transition={reduce ? { duration: 0 } : SPRING.soft} style={{ position: "absolute", inset: 0, borderRadius: cornerOf(999), background: ACCENT }} />}
                <motion.span layout="position" style={{ position: "relative", display: "grid", placeItems: "center", width: 22, height: 22 }}>
                  <motion.span key={on ? "on" : "off"} initial={reduce || !on ? false : { scale: 0.6, rotate: -12 }} animate={{ scale: 1, rotate: 0 }} transition={SPRING.pop} style={{ display: "grid" }}>{it.icon}</motion.span>
                  <AnimatePresence initial={false}>
                    {it.badge && !on && (
                      <motion.span
                        key="b"
                        aria-hidden
                        initial={reduce ? false : { scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={SPRING.pop}
                        style={{ position: "absolute", top: -6, right: typeof it.badge === "number" ? -8 : -3, minWidth: typeof it.badge === "number" ? 16 : 8, height: typeof it.badge === "number" ? 16 : 8, padding: typeof it.badge === "number" ? "0 4px" : 0, borderRadius: corner(999), background: INVERSE, color: "var(--smoui-on-inverse, Canvas)", fontSize: 10, fontWeight: 700, lineHeight: "16px", textAlign: "center", fontVariantNumeric: "tabular-nums", boxSizing: "border-box" }}
                      >
                        {typeof it.badge === "number" ? (it.badge > 9 ? "9+" : it.badge) : null}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.span>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.span
                      key="l"
                      layout="position"
                      initial={reduce ? false : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduce ? undefined : { opacity: 0 }}
                      transition={{ ...SPRING.fade, opacity: { duration: 0.15 } }}
                      style={{ position: "relative", whiteSpace: "nowrap" }}
                    >
                      {it.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
