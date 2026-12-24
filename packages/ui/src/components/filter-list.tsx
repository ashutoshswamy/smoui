import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { ACCENT, corner, EDGE, FADE_BLUR, FILL1, FILL2, ON_ACCENT, SPRING } from "./tokens";
import { useCorner } from "./style-provider";

export interface FilterItem {
  id: string;
  title: string;
  /** Line under the title. */
  meta?: string;
  tags: string[];
}

export interface FilterListProps {
  items: FilterItem[];
  /** Show only items that carry every chosen tag, instead of any. */
  match?: "any" | "all";
  className?: string;
}

/** Tag chips with live counts above a list. Choosing chips narrows the list: what stays glides up, what goes fades out, and the count and a clear button follow. */
export function FilterList({ items, match = "any", className }: FilterListProps) {
  const cornerOf = useCorner();
  const [on, setOn] = useState<string[]>([]);
  const reduce = useReducedMotion();
  const tags = useMemo(() => { const m = new Map<string, number>(); items.forEach((i) => i.tags.forEach((t) => m.set(t, (m.get(t) ?? 0) + 1))); return [...m]; }, [items]);
  const shown = items.filter((i) => !on.length || (match === "all" ? on.every((t) => i.tags.includes(t)) : on.some((t) => i.tags.includes(t))));
  const toggle = (t: string) => setOn((o) => (o.includes(t) ? o.filter((x) => x !== t) : [...o, t]));

  return (
    <div className={className} style={{ width: "100%" }}>
      <div role="group" aria-label="Filter by tag" style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {tags.map(([t, n]) => {
          const sel = on.includes(t);
          return (
            <motion.button key={t} type="button" aria-pressed={sel} onClick={() => toggle(t)} layout={!reduce} whileTap={{ scale: 0.94 }}
              transition={SPRING.settle}
              style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: sel ? "7px 12px 7px 10px" : "7px 12px", border: 0, borderRadius: cornerOf(999), background: sel ? ACCENT : FILL2, boxShadow: EDGE, color: sel ? ON_ACCENT : "inherit", font: "inherit", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "background .2s, color .2s" }}>
              <AnimatePresence initial={false}>{sel && <motion.span key="c" initial={{ width: 0, opacity: 0, scale: 0.4 }} animate={{ width: 14, opacity: 1, scale: 1 }} exit={{ width: 0, opacity: 0, scale: 0.4 }} transition={SPRING.settle} style={{ display: "grid", overflow: "hidden" }}><Icon name="check" size={14} strokeWidth={3} /></motion.span>}</AnimatePresence>
              {t}<span style={{ opacity: 0.6, fontVariantNumeric: "tabular-nums" }}>{n}</span>
            </motion.button>
          );
        })}
        <AnimatePresence>
          {on.length > 0 && <motion.button key="clear" type="button" onClick={() => setOn([])} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 0.7, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={SPRING.pop} style={{ border: 0, background: "transparent", color: "inherit", font: "inherit", fontSize: 13, cursor: "pointer", padding: "7px 8px", textDecoration: "underline", textUnderlineOffset: 3 }}>Clear</motion.button>}
        </AnimatePresence>
      </div>
      <div aria-live="polite" style={{ fontSize: 12.5, opacity: 0.5, margin: "14px 2px 8px", fontVariantNumeric: "tabular-nums" }}>{shown.length} of {items.length}</div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6, position: "relative" }}>
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((it) => (
            <motion.li key={it.id} layout={!reduce} initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.12 } }} transition={{ layout: SPRING.soft, default: SPRING.settle, opacity: { duration: 0.2 } }}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: cornerOf(16), background: FILL1, boxShadow: EDGE }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{it.title}</div>
                {it.meta && <div style={{ fontSize: 12.5, opacity: 0.55, marginTop: 1 }}>{it.meta}</div>}
              </div>
              <div style={{ display: "flex", gap: 4 }}>{it.tags.map((t) => <span key={t} style={{ padding: "2px 8px", borderRadius: corner(999), background: on.includes(t) ? ACCENT : FILL2, boxShadow: EDGE, color: on.includes(t) ? ON_ACCENT : "inherit", fontSize: 11.5, fontWeight: 500, transition: "background .2s" }}>{t}</span>)}</div>
            </motion.li>
          ))}
        </AnimatePresence>
        {shown.length === 0 && <motion.li initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} transition={FADE_BLUR} style={{ padding: 20, textAlign: "center", fontSize: 13.5 }}>Nothing carries all of those tags.</motion.li>}
      </ul>
    </div>
  );
}
